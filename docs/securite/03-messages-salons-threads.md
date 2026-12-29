# 03 — Messages de salons (Threads)

| | |
|---|---|
| **Date** | 2026-09-28 — revu le 2026-12-29 (signatures, rotation, E2EE v5) |
| **Fichiers clés** | [`synco_app/src/views/OrgSpace/views/ThreadView.vue`](https://github.com/SilverCore-Git/synco_app/blob/main/src/views/OrgSpace/views/ThreadView.vue), [`synco_app/src/views/OrgSpace/components/popup/CreateNewThread.vue`](https://github.com/SilverCore-Git/synco_app/blob/main/src/views/OrgSpace/components/popup/CreateNewThread.vue), [`src/websocket/routes/thread.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/websocket/routes/thread.ts) |
| **Modèles Prisma** | `Thread`, `ThreadKey`, `Message`, `MessageReaction`, `ThreadInvite` |
| **Statut** | ✅ **E2EE** sur le corps des messages — ❌ métadonnées et réactions en clair |

---

## 1. Le modèle de clé : une `ThreadKey` par salon

Un **Thread** (salon textuel ou vocal) possède **une clé AES-256-GCM unique**, la `ThreadKey`, générée dans le navigateur du créateur au moment de la création du salon :

```ts
// CreateNewThread.vue
const newThreadKey = await generateThreadKey();          // AES-GCM 256, extractable
for (const member of members) {
    // scellé pq1 (ML-KEM-1024) si le membre est en v5, RSA-OAEP sinon
    const encryptedKey = await sceller(newThreadKey, member);
}
// POST { keys: encryptedKeysPayload }
```

Chaque membre reçoit **sa propre copie de la même clé AES**, scellée avec sa clé publique : ML-KEM-1024 (`pq1`) pour un compte v5, RSA-OAEP pour un compte qui n'a pas migré. La clé est accompagnée d'une **enveloppe signée** par son créateur, que les autres membres vérifient. Le serveur ne stocke que ces scellés (`ThreadKey.encryptedKey`, elle-même re-chiffrée par la couche base). **La clé AES en clair n'existe jamais côté serveur.**

Un membre sans `publicKey` (compte n'ayant jamais déverrouillé son E2EE) est simplement ignoré à la distribution.

## 2. Récupération de la clé à l'ouverture d'un salon

Via WebSocket, `get-thread-access` :

```
client ──"get-thread-access" {threadId}──▶ synco_api
                                              │ vérifie la permission d'espace (getPermission)
                                              │ cherche ThreadKey(threadId, userId)
        ◀──{ encryptedKey }───────────────────┘
client : vérifie l'enveloppe signée, ouvre le scellé avec sa clé privée → CryptoKey AES-GCM
```

Trois issues possibles :

| Cas | Réponse |
|---|---|
| Clé trouvée | `{ encryptedKey }` |
| Membre du salon mais sans clé (après réinitialisation d'E2EE) | `{ error, needsReadd: true }` → « Un administrateur doit vous réajouter » |
| Non membre | `{ error }` générique |

Tant que `currentThreadKey` est `null`, **la zone de saisie est désactivée** (`:disabled="!currentThreadKey"`). Il n'existe **aucun repli en clair** : impossible d'envoyer un message non chiffré dans un salon.

## 3. Redistribution de clé à un nouveau membre

Deux événements WebSocket coopèrent :

1. **`request-thread-keys`** — le nouveau membre diffuse sa demande et sa clé publique à la salle (`space:<id>` ou `org:<id>`).
2. **`distribute-thread-keys`** — un membre déjà en possession de la clé la rescelle pour le demandeur et l'envoie.

Le serveur vérifie notamment **trois conditions** avant d'accepter l'écriture (durcissement issu de l'audit `C7-bola-ecrasement-cles-e2ee-thread`) :

- le distributeur est bien membre (ou propriétaire) du salon ;
- le distributeur possède **lui-même** une `ThreadKey` pour ce salon (preuve d'un accès E2EE légitime) ;
- la cible est elle aussi membre du salon.

Une copie existante n'est jamais écrasée. La copie partagée doit être celle de la version courante de la clé. Passé l'échéance de la migration v5, un compte non migré ne reçoit plus de copie.

> ⚠️ **La distribution dépend d'un pair en ligne.** Si personne ne possédant la clé n'est connecté, le nouveau membre reste bloqué sur « clé introuvable » jusqu'à ce qu'un membre ouvre le salon.

## 4. Envoi d'un message

Le client chiffre le texte avec la `ThreadKey`, signe le tout, puis émet `send-message`.

- `content` : ciphertext AES-256-GCM en base64, tag de 128 bits inclus.
- `iv` : IV de 96 bits aléatoire. **C'est le vrai vecteur d'initialisation.**
- `nonce` : ⚠️ **champ résiduel non cryptographique** pour les messages de salon.
- Signature de l'expéditeur, sur le salon, l'auteur et le contenu chiffré.

| Format | Auteur | Signature |
|---|---|---|
| `m2` | Compte v4 ou antérieur | ECDSA P-256, clé du compte |
| `m3` | Synco AI | Voir la fiche [Runtime](./runtime-synco-ai.md) |
| `m4` | Compte v5 | ML-DSA-44, clé de l'appareil certifiée par le compte |
| `m5` | Texte de l'IA envoyé par un compte v5 | ML-DSA-44, clé de l'appareil |

En v5, l'identifiant et la révision du message sont signés aussi, et ces données sont authentifiées par le chiffrement.
Détail : fiche [15](./15-e2ee-v5-post-quantique.md).

## 5. Réception et déchiffrement

À la réception, le client déchiffre chaque message avec `decryptMessageWithContentKey(content, iv, threadKey)`.

En cas d'échec (clé absente, IV manquant, message d'une ancienne génération de clé), **l'erreur est absorbée** et le message s'affiche comme :

```
[⚠️ Impossible de déchiffrer ce message.]
```

Si le message se déchiffre mais que sa **signature est fausse**, son texte n'est pas montré :

```
[⚠️ Expéditeur non vérifié — ce message n'est pas affiché.]
```

C'est un choix délibéré : un seul message illisible ne doit pas casser l'affichage du fil entier.

Le déchiffrement se fait **par lots de 10** (`BATCH_SIZE`) pour ne pas bloquer le thread principal sur un long historique.

## 6. Édition de message

L'édition suit exactement le même chemin : le nouveau contenu est rechiffré et signé côté client avant émission. Le serveur ne voit jamais le texte modifié.

## 7. Ce qui **n'est pas** E2EE dans un salon

| Donnée | Visible par le serveur ? | Chiffré en base ? |
|---|---|---|
| Corps du message | ❌ Non | ✅ (double couche) |
| `senderId` (auteur) | ✅ **Oui** | ❌ Non |
| `threadId` (salon) | ✅ **Oui** | ❌ Non |
| `createdAt` / `updatedAt` | ✅ **Oui** | ❌ Non |
| `replyToId`, `transferId` (fil de réponses) | ✅ **Oui** | ❌ Non |
| `edited` (a été modifié) | ✅ **Oui** | ❌ Non |
| Longueur approximative du message | ✅ **Oui** (taille du ciphertext) | — |
| **Réactions emoji** | ✅ **Oui, en clair** | ❌ **Non chiffré** |
| Nom du salon | ❌ Non lisible en base | ✅ `Thread.name` chiffré |
| Nom de la catégorie / de l'espace | ❌ Non lisible en base | ✅ chiffrés |
| Liste des membres (`membersId`, `writersId`) | ✅ **Oui** | ❌ Non |
| `isPrivate`, `isReadOnly`, `type` | ✅ **Oui** | ❌ Non |
| Références `<@:id>` extraites du message | ✅ **Oui** (`MessageReference`) | partiellement |

### Le cas des réactions

`MessageReaction.emoji` est stocké **en clair, sans annotation `/// @encrypted`**. Le serveur sait donc que l'utilisateur X a réagi « 👍 » au message Y à l'instant Z. C'est une fuite de signal social non négligeable (approbation, désaccord) sur un contenu par ailleurs E2EE.

### Le cas des références

Quand un message contient `<@:userId>` ou `<#:threadId>`, ces jetons sont **extraits côté client et envoyés en clair** au serveur (`extractReferenceTokens`) pour alimenter le modèle `MessageReference` (mentions, liens entre ressources). Le serveur apprend donc **qui est mentionné dans quel message**, même sans en lire le texte.

## 8. Messages postés par webhook

`Message.isWebhook = true` avec `webhookId`, `webhookName`, `webhookAvatar` et `embeds` (`Json`, donc **en clair en base**). Un message de webhook ne suit pas le chemin E2EE client, et l'app l'affiche avec la mention « Non chiffré » — voir fiche [11](./11-webhooks-notifications-presence.md).

## 9. Invitations de salon (`ThreadInvite`)

| Champ | Nature |
|---|---|
| `code` | Code d'invitation unique, **en clair** |
| `expiresAt` | Fenêtre de validité (obligatoire) |
| `maxUses` / `uses` | Compteur d'usage, `null` = illimité dans la fenêtre |

> L'audit `L7-liens-invitation-100-ans` (11/09/2026) avait relevé des liens à durée de vie quasi infinie. Corrigé depuis.

⚠️ **Un invité rejoignant par lien n'a pas de `ThreadKey`.** Il ne peut donc ni lire l'historique chiffré ni participer à un appel vocal E2EE de ce salon — voir fiche [07](./07-salons-vocaux-livekit.md).

## 10. Rotation de clé

> **Réglage du serveur.** La rotation n'a lieu que si `E2EE_KEY_ROTATION=on`. Sinon, un retrait reste une révocation
> **applicative** : le serveur ne sert plus les messages, mais la clé ne change pas.

Quand un membre quitte ou est retiré du salon, de l'espace ou de l'organisation, ou que son compte est supprimé :

1. ses copies de clé sont supprimées et ses appareils déconnectés du salon ;
2. le serveur demande une rotation et **suspend l'écriture** dans le salon (`409 key_rotation_required`) ;
3. l'appareil d'un membre restant tire une nouvelle `ThreadKey`, la scelle pour chacun, signe l'ensemble et l'envoie ;
4. l'écriture reprend sous la nouvelle version. Un message chiffré sous l'ancienne est refusé (`409 key_rotated`).

La clé précédente est chiffrée sous la nouvelle (maillon `skc1`), ce qui garde l'historique lisible aux membres, y
compris aux nouveaux.

Le passage à la v5 déclenche aussi une rotation, sans suspendre l'écriture (fiche [15](./15-e2ee-v5-post-quantique.md)).

**Limites :**

- un ancien membre qui a gardé une copie de l'ancienne clé peut toujours ouvrir ce qu'elle protégeait, s'il en obtient le
  ciphertext ;
- la rotation dépend d'un appareil en ligne : tant qu'aucun membre n'ouvre l'app, l'écriture reste suspendue.

Code : [`keyRotationService.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/services/keyRotation/keyRotationService.ts), [`keyRotation.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyRotation.ts).
