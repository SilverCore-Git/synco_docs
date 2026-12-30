# 04 — Messages privés (DM)

| | |
|---|---|
| **Date** | 2026-09-28 — revu le 2026-12-29 (E2EE v5) |
| **Fichiers clés** | [`synco_app/src/views/OrgSpace/views/ChatView.vue`](https://github.com/SilverCore-Git/synco_app/blob/main/src/views/OrgSpace/views/ChatView.vue), [`synco_app/src/assets/utils/dmCrypto.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/dmCrypto.ts), [`src/routes/dmKeys.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/routes/dmKeys.ts), [`src/websocket/routes/dm.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/websocket/routes/dm.ts) |
| **Modèles Prisma** | `DMMessage`, `DMConversationKey`, `DMMessageReaction` |
| **Statut** | ✅ **E2EE** sur le corps des messages et les pièces jointes |

---

## 1. Deux mécanismes distincts dans le même module

Les messages privés utilisent deux systèmes de clés. Le premier dépend de la version du compte qui envoie :

| Contenu | Compte v4 ou antérieur | Compte v5 |
|---|---|---|
| **Corps du message** | Une clé AES jetable **par message** (`d2`, `d3` pour un texte de l'IA) | **Clé de conversation** (`d4`, `d5` pour un texte de l'IA) |
| **Pièces jointes** | Clé de conversation `DMConversationKey` | Clé de conversation `DMConversationKey` |

La v5 abandonne la clé par message : deux scellés ML-KEM de plus de 2 000 caractères par message auraient été trop
lourds. La clé de conversation est versionnée, et chaque message cite sa version.

## 2. Corps du message — enveloppe hybride par message

Cette section décrit les messages `d2` et `d3`. Ils restent lisibles, y compris par un compte passé en v5.

`encryptForPeer()` ([`crypto.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/crypto.ts)) :

```
1. messageKey = AES-GCM 256 générée aléatoirement, pour ce message uniquement
2. ciphertext = AES-GCM(messageKey, iv, texte)
3. encryptedAesKey     = RSA-OAEP(clePubliqueDestinataire, messageKey)
4. selfEncryptedAesKey = RSA-OAEP(clePubliqueExpediteur,   messageKey)
```

Le **double scellement** est essentiel : sans `selfEncryptedAesKey`, l'expéditeur serait incapable de relire ses propres messages envoyés (il ne possède pas la clé privée du destinataire).

À la lecture, le client choisit la bonne enveloppe :

```ts
const keyToUse = (msg.senderId === user.value?.id)
    ? msg.selfEncryptedAesKey     // je suis l'expéditeur
    : msg.encryptedAesKey;        // je suis le destinataire
```

Le message est aussi signé par la clé ECDSA P-256 de l'expéditeur.

### Messages d'un compte v5

Le texte est chiffré en AES-256-GCM avec la clé de conversation, puis signé en ML-DSA-44 par l'appareil. La signature
couvre l'expéditeur, le destinataire, l'identifiant du message et sa révision. Un message dont la signature ne se vérifie
pas n'est pas affiché. Détail : fiche [15](./15-e2ee-v5-post-quantique.md).

> Tant que le correspondant n'a pas migré, sa copie de la clé de conversation est scellée en **RSA**. La conversation
> entière n'est alors pas mieux protégée qu'en v4 contre un ordinateur quantique.

### Correspondance des champs en base

| Champ `DMMessage` | Contenu réel |
|---|---|
| `content` | ciphertext AES-GCM, base64 |
| `nonce` | ⚠️ **l'IV AES-GCM** (contrairement aux messages de salon, où l'IV est dans `iv`) |
| `encryptedAesKey` | clé AES scellée pour le destinataire (vide en v5) |
| `selfEncryptedAesKey` | clé AES scellée pour l'expéditeur (vide en v5) |
| `isE2EE` | drapeau booléen |

> Incohérence de nommage entre `Message` (IV dans `iv`, `nonce` inutilisé) et `DMMessage` (IV dans `nonce`, pas de champ `iv`). Sans impact sur la sécurité, mais piège lors de toute reprise du code.

## 3. ⚠️ Le drapeau `isE2EE` et le repli en clair

Un `DMMessage` avec `isE2EE = false` transporte du **texte en clair**, protégé uniquement par la couche de chiffrement en
base. Il s'agit de messages antérieurs à l'E2EE.

**L'app n'envoie plus de message en clair.** Si le compte est verrouillé, si le correspondant n'a pas de clé ou si le
chiffrement échoue, l'envoi est refusé.

Un message en clair est affiché avec la mention **« Non chiffré »**, pour ne pas être confondu avec un message protégé.

## 4. Vérification de la clé du correspondant (TOFU)

Avant chaque envoi, `ChatView.vue` compare la clé publique du destinataire à celle mise en cache localement (`requireTrustedKey`, cf. fiche [01](./01-fondations-cryptographiques.md) §4).

Si la clé a changé :

1. l'envoi est **interrompu** ;
2. le texte est restitué dans la zone de saisie (rien n'est perdu) ;
3. l'empreinte SHA-256 complète est affichée dans un panneau dédié ;
4. l'utilisateur doit confirmer explicitement avant tout nouvel envoi.

Une exception : un changement **signé par l'ancienne clé** (renouvellement des clés, passage en v5) est accepté sans alerte.

C'est la défense anti-interception la plus visible du produit.

## 5. Pièces jointes — `DMConversationKey`

[`dmCrypto.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/dmCrypto.ts) reprend la logique de `getWorkspaceKey()` en la réduisant à deux participants.

```
GET /api/dm/:peerId/key
  ├─ 200 → { encryptedKey, version } → pq1 ou RSA-OAEP → CryptoKey AES-GCM (mise en cache)
  └─ 404 → aucune clé encore : le client en génère une (v1),
           la scelle pour lui-même ET pour le correspondant,
           signe l'enveloppe, puis POST /api/dm/:peerId/key { encryptedKeyForMe, encryptedKeyForPeer, … }
```

Une clé dont l'origine n'est pas prouvée sert à lire, pas à écrire (fiche [01](./01-fondations-cryptographiques.md), §6.3).
Un appareil qui la connaissait déjà la signe après coup (`POST /api/dm/:peerId/key/envelope`). Sinon, l'un des deux
participants peut créer une nouvelle clé (`POST /api/dm/:peerId/key/rotate`, `manual: true`). S'il ne peut plus ouvrir
l'ancienne, l'autre garde sa copie, donc son historique.

Particularités :

- **Pas d'entité « conversation » en base.** La paire `(userOneId, userTwoId)` est triée lexicographiquement (`sortedPair`) pour que la recherche soit symétrique quel que soit l'initiateur.
- Deux lignes `DMConversationKey` sont créées d'un coup, une par `ownerId`, via `createMany({ skipDuplicates: true })` — la course entre les deux participants est ainsi inoffensive.
- **Pas d'étape « l'admin distribue à tout le monde »** : le premier arrivé (expéditeur ou destinataire) peut créer la version 1.
- Le serveur vérifie `sharesOrgWith(userId, peerId)` sur les deux routes — on ne peut pas créer une clé de conversation avec un utilisateur avec qui on ne partage aucune organisation (durcissement issu de l'audit `M11-dm-appels-sans-relation`).

Le fichier lui-même est chiffré côté client par `encryptFileLocal(buffer, DMConversationKey)` — même mécanisme que les fichiers d'espace, voir fiche [05](./05-fichiers-et-stockage.md).

> Le fichier est **uploadé avant** que le `DMMessage` n'existe : `uploadFile` reçoit `dmPeerId` pour pouvoir chiffrer sans connaître encore l'id du message, qui est rattaché après coup par `edit-dm-message-files`.

## 6. Messages riches : invitation à un salon vocal

`DMMessage.type = 'voice_invite'` porte un instantané dénormalisé au moment de l'envoi :

| Champ | Chiffré en base ? | E2EE ? |
|---|---|---|
| `voiceInviteThreadName` | ✅ Oui | ❌ Non |
| `voiceInviteThreadId` | ❌ Non | ❌ Non |
| `voiceInviteOrgId` | ❌ Non | ❌ Non |
| `voiceInviteSpaceId` | ❌ Non | ❌ Non |

Une invitation vocale est donc **entièrement lisible par le serveur** (il sait qui invite qui dans quel salon), le nom du salon étant seulement protégé par la couche base.

## 7. Ce qui **n'est pas** E2EE dans un DM

| Donnée | Visible par le serveur ? | Chiffré en base ? |
|---|---|---|
| Corps du message (si `isE2EE`) | ❌ Non | ✅ |
| `senderId` / `recipientId` | ✅ **Oui** — le graphe social complet | ❌ Non |
| `createdAt` | ✅ **Oui** | ❌ Non |
| `replyToId` | ✅ **Oui** | ❌ Non |
| `edited` | ✅ **Oui** | ❌ Non |
| **Réactions emoji** (`DMMessageReaction`) | ✅ **Oui, en clair** | ❌ **Non** |
| Type de message (`text` / `voice_invite`) | ✅ **Oui** | ❌ Non |
| Cible d'une invitation vocale | ✅ **Oui** | partiellement |
| Nom des fichiers joints | ❌ Non lisible | ✅ `StoredFile.originalName` |
| Taille / type MIME des fichiers | ✅ **Oui** | ❌ Non |
| Références/mentions extraites | ✅ **Oui** | partiellement |

## 8. Rotation

La clé de conversation est renouvelée **une fois les deux participants passés en v5**, quand la migration est ouverte.
Le serveur la signale à l'app, qui tire la nouvelle clé, la scelle en ML-KEM pour les deux et la signe
(`POST /api/dm/:peerId/key/rotate`). La clé précédente est chiffrée sous la nouvelle (maillon `skc1`) : les anciens
fichiers et messages restent lisibles.

**Limites :**

- Il n'y a pas d'autre déclencheur. Entre deux comptes v4, la clé de conversation est permanente.
- Pas de confidentialité persistante (*forward secrecy*) : une clé de conversation qui fuit ouvre tout ce qu'elle a
  protégé, et les versions précédentes par les maillons — voir fiche [12](./12-perimetre-limites-modele-de-menace.md).
- Pour les messages `d2` et `d3`, la fuite d'une clé de message n'expose que ce message. En v5, elle expose les messages de
  la conversation sous cette version. C'est le prix du passage à la clé de conversation.
- La compromission des **clés privées d'un compte** ouvre rétroactivement tout son historique, dans les deux cas.
