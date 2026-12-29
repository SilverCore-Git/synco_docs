# 08 — Sessions éphémères

| | |
|---|---|
| **Date** | 2026-09-28 — revu le 2026-12-29 (échange de clés `kx2`, E2EE v5) |
| **Fichiers clés** | [`meetKeyAgreement.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/meetKeyAgreement.ts), [`kx2.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/kx2.ts), [`synco_app/src/composables/usePrivatMeet.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/composables/usePrivatMeet.ts), [`synco_app/src/views/OrgSpace/views/PrivateMeetView.vue`](https://github.com/SilverCore-Git/synco_app/blob/main/src/views/OrgSpace/views/PrivateMeetView.vue) |
| **Modèles Prisma** | **aucun** — rien n'est jamais persisté |
| **Statut** | ✅ **E2EE, zéro persistance** — le mode le plus confidentiel de Synco |

---

## 1. Ce que c'est

Une **session éphémère** est une conversation texte + transfert de fichiers **strictement de point à point**, lancée depuis une conversation privée (bouton « Session éphémère » dans `ChatView.vue`). Elle ne laisse **aucune trace** :

- aucun modèle Prisma, aucune écriture en base ;
- rien ne transite par `synco_api` hormis l'invitation initiale (socket) ;
- à la fermeture, tout est purgé de la mémoire du navigateur.

C'est l'équivalent Synco d'une conversation « off the record ».

## 2. Architecture

```
  Alice ◀════ PeerJS DataConnection (WebRTC DataChannel, DTLS) ════▶ Bob
    │                                                                 │
    └──── invitation / refus / annulation ──▶ socket Synco ◀──────────┘
```

Comme pour les appels P2P, la configuration est **STUN-only, sans TURN** (`PEER_CONFIG` partagé) : la connexion est garantie directe, ou elle échoue.

### Isolation de l'espace de noms PeerJS

`useSecurePeer.ts` (appels) et `usePrivatMeet.ts` (sessions éphémères) enregistrent tous deux un `Peer` sur le **même serveur de signalisation** et sont initialisés côte à côte dans `OrgLayout.vue`. Deux objets `Peer` revendiquant le même identifiant entrent en conflit — le serveur ne maintient qu'une connexion par id.

D'où le suffixe `-meet` (`MEET_PEER_SUFFIX`) appliqué à l'identifiant des sessions éphémères, qui isole complètement les deux espaces de noms. C'était la cause exacte d'une boucle « Établissement du canal sécurisé » qui s'ouvrait et se refermait sans fin.

## 3. Clés de session — jetables et indépendantes de l'identité

À chaque session, l'app qui invite tire une **paire ML-KEM-1024 neuve**. L'échange `kx2` en tire deux clés AES-256-GCM,
une par sens. C'est le même échange que pour les appels (fiche [06](./06-appels-prives-p2p.md) §4).

- **Ces clés n'ont aucun rapport avec l'identité du compte.** Le PIN n'est pas requis pour une session éphémère.
- Elles ne sont **jamais envoyées au serveur**.
- La graine ML-KEM est effacée dès que les clés de session sont établies ; celles-ci disparaissent avec la session.

➡️ Conséquence : **forward secrecy réelle**. Compromettre plus tard les clés d'un compte ne donne aucune prise sur une
session éphémère passée.

➡️ Revers de la médaille : l'échange **n'est pas signé par l'identité du compte**. Il est lié au secret de l'invitation,
qui passe par le serveur (§4). Contre le serveur lui-même, seule la comparaison du code de vérification protège.

## 4. Poignée de main

```
invitation   →  secret aléatoire de 32 octets, transmis par le socket Synco au seul destinataire
canal ouvert →  KX2_OFFER → KX2_ANSWER → KX2_FINISH, dérivation liée à ce secret
             →  confirmation de clé des deux côtés, puis code de 12 chiffres
```

- Seul le pair attendu est admis, et il doit connaître le secret : un autre membre de l'organisation ne peut pas prendre
  sa place. Une invitation sans secret est refusée.
- Le serveur voit passer ce secret. Un serveur malveillant pourrait donc s'interposer. Les deux codes seraient alors
  différents : les comparer de vive voix le révèle.
- Un échec ou un délai de plus de 20 secondes ferme la connexion. Rien ne part tant que l'échange n'est pas confirmé.

### Face à une app ancienne

Si l'app d'en face ne connaît pas `kx2`, l'app à jour répond avec l'ancien échange, en **RSA-OAEP 4096** éphémère,
authentifié par le secret de l'invitation. Elle affiche « Protection réduite » et ne montre pas de code. Elle ne propose
jamais cet ancien échange d'elle-même.

## 5. Messages texte

Tout passe par un canal chiffré, `MEET2` :

```
conn.send({ type: 'MEET2', k: 'text', ct: AES-GCM(clé du sens, texte) })
IV et données authentifiées = type du message et numéro d'ordre
```

Le numéro d'ordre n'est pas transmis, chaque côté le compte. Un message rejoué, supprimé, déplacé ou présenté sous un
autre type ne se déchiffre donc pas.

L'expéditeur garde le texte en clair dans son propre état local : il n'a rien à relire depuis un stockage.

## 6. Transfert de fichiers chiffré

Les fichiers passent par le même canal `MEET2`, en octets bruts.

> **Pas de base64 ici** : les objets envoyés par une `DataConnection` PeerJS utilisent sa sérialisation binaire native (le même mécanisme qui découpe déjà les gros payloads). Encoder en base64 n'ajouterait que ~33 % de taille pour rien.

### Protocole en trois temps

| Étape | Message | Contenu, entièrement chiffré |
|---|---|---|
| 1 | `file-meta` | Identifiant, nom, type, taille, nombre de morceaux |
| 2 | `file-chunk` × N | Morceaux de **64 Ko**, chacun avec l'identifiant et son index |
| 3 | `file-received` | Accusé de réception, **après déchiffrement réussi** |

**Chaque morceau est chiffré séparément**, dans l'ordre du canal. Il n'y a pas de clé par fichier. Le découpage sert aussi
à afficher une progression réelle des deux côtés.

### Limites

| Paramètre | Valeur | Raison |
|---|---|---|
| Taille max | **200 Mo** | Le fichier reçu est gardé en entier en mémoire |
| Taille de morceau | 64 Ko | Granularité du chiffrement et de la progression |

### Accusé de réception distinct

`confirmedReceived` (déclenché par l'accusé de réception) est **distinct** de `status: 'done'` : le premier signifie « le correspondant a reçu **et déchiffré** », le second seulement « j'ai fini d'envoyer tous les morceaux ». Cette distinction alimente `hasPendingFileTransfer`, qui **empêche de fermer la session** tant qu'un transfert n'est pas réellement terminé des deux côtés.

## 7. Purge mémoire à la fermeture

`cleanupMeetState()` est explicite sur un point souvent oublié :

```ts
// Vider messages.value ne suffit pas à réellement libérer un fichier de la
// mémoire : chaque bulle fichier porte un Blob URL (URL.createObjectURL, côté
// envoyeur ET receveur) qui garde le Blob sous-jacent vivant tant qu'il n'est
// pas explicitement révoqué — sans ça, le contenu déchiffré resterait
// accessible en mémoire (via cette URL) bien après la fin de la session.
for (const msg of messages.value) {
    if (msg.fileUrl) URL.revokeObjectURL(msg.fileUrl);
}
messages.value = [];
incomingFileTransfers.clear();   // purge les transferts entrants incomplets
```

C'est une attention rare et correcte : sans `revokeObjectURL`, le contenu déchiffré resterait récupérable via l'URL blob bien après la fin de la session.

L'objet `Peer` lui-même **n'est pas détruit** (c'est le point d'écoute pour toute la session d'organisation), mais les clés de session et tous les contenus le sont.

## 8. Indicateur de sécurité affiché

`PrivateMeetView.vue` affiche un bouclier dont la couleur reflète `connectionType` :

| État | Icône | Libellé |
|---|---|---|
| Direct | 🔒 vert (`bi-shield-lock-fill`) | « Chiffré de bout en bout, P2P » |
| Relayé | ⚠️ jaune (`bi-shield-exclamation`) | « Chiffré — connexion relayée » |
| App ancienne en face | ⚠️ jaune (`bi-shield-exclamation`) | « Protection réduite : l'app de votre correspondant n'est pas à jour » |

Un clic sur le bouclier ouvre le détail, avec le code de vérification à lire de vive voix. L'utilisateur est aussi informé si la connexion n'est pas strictement directe.

> Note : `PEER_CONFIG` étant STUN-only, le cas « relayé » ne devrait pas se produire via `turn.peerjs.com`. L'indicateur reste utile si la configuration ICE évolue.

## 9. Survie à la navigation

L'état est au **niveau module** (pas par instance de composant) : une session éphémère survit au changement de route, de salon ou d'espace de travail. Elle ne se termine que sur :

- le bouton « raccrocher » (`requestClose`) ;
- un refus (`privateMeet:declined`) ou une annulation (`privateMeet:cancelled`) ;
- la fermeture du canal par le correspondant ;
- un délai d'attente sans réponse.

`close({ flush: true })` fait circuler un message de fermeture dans le canal avant de le fermer, pour que l'autre côté soit prévenu.

## 10. Ce que le serveur sait

| Donnée | Connue du serveur ? |
|---|---|
| Contenu des messages | ❌ **Non** |
| Contenu des fichiers | ❌ **Non** |
| Secret de l'invitation | ✅ **Oui** (il ne suffit pas à lire la session, voir §4) |
| Noms de fichiers, tailles | ❌ **Non** (ils transitent dans le canal P2P) |
| Qu'une session a été initiée, entre qui et qui | ✅ **Oui** (`privateMeet:call` sur le socket) |
| Quand elle a commencé | ✅ **Oui** |
| Quand elle s'est terminée | ⚠️ Partiellement (annulation/refus passent par le socket ; une fermeture normale passe par le canal P2P) |
| Adresses IP des deux pairs | ✅ **Oui** (signalisation + candidats ICE) |

## 11. Synthèse comparative

| | Session éphémère | DM classique |
|---|---|---|
| Persistance | ❌ Aucune | ✅ En base |
| Clés | Éphémères, par session | Clé de conversation (v5) ou clé par message (v4), scellée vers l'identité |
| Forward secrecy | ✅ **Oui** | ❌ Non |
| Clé rattachée à l'identité du compte | ❌ **Non** | ✅ Oui (TOFU) |
| Vérification de vive voix | ✅ Code de 12 chiffres | ✅ Empreinte de la clé |
| Transite par `synco_api` | ❌ Non | ✅ Oui |
| Pièces jointes | En mémoire, 200 Mo max | Stockées, chiffrées, sans limite comparable |
| Fonctionne derrière NAT symétrique | ❌ Non | ✅ Oui |
