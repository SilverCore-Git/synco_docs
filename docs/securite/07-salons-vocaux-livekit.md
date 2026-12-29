# 07 — Salons vocaux de Thread (LiveKit)

| | |
|---|---|
| **Date** | 2026-09-28 — revu le 2026-12-29 (E2EE v5) |
| **Fichiers clés** | [`synco_app/src/composables/useLiveKit.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/composables/useLiveKit.ts), [`src/routes/LiveKit.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/routes/LiveKit.ts) |
| **Infrastructure** | Serveur LiveKit (SFU) auto-hébergé |
| **Statut** | ✅ **E2EE** (activé et vérifié) quand le salon possède une `ThreadKey` — ⚠️ sinon non chiffré, signalé par un badge |

---

## 1. Pourquoi un SFU et pas du P2P ?

Un appel de groupe en pair-à-pair pur exige N×(N−1) connexions : impraticable au-delà de 3-4 participants. Synco utilise donc un **SFU** (Selective Forwarding Unit) LiveKit : chaque participant publie un flux vers le serveur, qui le redistribue.

Ce serveur est donc, par construction, **sur le chemin du média** — d'où la nécessité d'un E2EE applicatif par-dessus.

## 2. La clé E2EE = la `ThreadKey` du salon

C'est l'élégance de la conception : **aucun nouveau secret n'est introduit**. La clé de chiffrement média du salon vocal est **exactement la même clé AES-256** qui chiffre déjà les messages texte de ce Thread.

```
GET /api/livekit/token?threadId=…
   │  vérifie requireThreadAccess(userId, threadId)      ← audit P4
   │  génère un AccessToken LiveKit (identité, TTL 2h, canPublish conditionnel)
   │  lit ThreadKey(threadId, userId)
   ▼
{ url, token, e2eeKey: threadKey?.encryptedKey ?? null }
```

La réponse porte aussi `e2eeRequired: true` dès qu'au moins un membre détient une `ThreadKey` pour ce salon.

Côté client (`useLiveKit.ts`, correctif de l'audit FC3 du 01/10) :

```ts
const threadKey = /* scellé pq1 ou RSA ouvert avec la clé privée du compte */;
// Clé média dédiée, liée au salon : la clé de messages n'est pas réutilisée telle quelle.
const mediaKey  = HKDF-SHA256(threadKey, info = "synco-livekit-media-v1:" + threadId);
await keyProvider.setKey(mediaKey);

const room = new Room({ e2ee: { keyProvider, worker } });
await room.setE2EEEnabled(true);   // indispensable : l'option e2ee seule n'active rien
await room.connect(url, token);
if (!room.isE2EEEnabled) { /* on coupe : échec fermé */ }
```

Avant ce correctif, `setE2EEEnabled(true)` n'était jamais appelé : l'option `e2ee` du constructeur installe le worker mais laisse `encryptionType = NONE`, si bien que **le média partait en clair vers le SFU** pour tous les salons.

Le champ `e2eeKey` renvoyé par l'API est un **scellé**, en ML-KEM (`pq1`) pour un compte v5 et en RSA-OAEP sinon, inexploitable sans la clé privée du destinataire. **`synco_api` ne manipule jamais la clé AES en clair**, et le serveur LiveKit ne la reçoit jamais du tout.

Le chiffrement/déchiffrement média s'exécute dans un **Web Worker dédié** (`livekit-client.e2ee.worker.js`), isolé du thread principal.

## 3. Échec fermé et choix explicite

| Situation | Comportement |
|---|---|
| Membre du salon avec une `ThreadKey` | ✅ E2EE activé et vérifié après connexion ; badge vert « Chiffré de bout en bout » |
| Clé présente mais indéchiffrable (compte verrouillé, scellé qui ne s'ouvre pas) | ⛔ L'appel n'est **pas** rejoint (message d'erreur) |
| Salon chiffré (`e2eeRequired`) mais copie de clé manquante | ⛔ L'appel n'est **pas** rejoint |
| Salon sans aucune `ThreadKey` (ancien salon) | ⚠️ Rejoint directement, sans action de l'utilisateur ; badge jaune « Non chiffré » |
| Invité par lien d'invitation, salon chiffré | ⛔ Refusé par l'API (409) : il ne pourrait ni entendre ni être entendu |
| Invité par lien d'invitation, salon sans clé | ⚠️ Rejoint en clair, badge jaune visible |

Un participant distant qui publie en clair dans un salon chiffré déclenche un avertissement (`ParticipantEncryptionStatusChanged`).

## 4. Contrôle d'accès à la salle

Le jeton LiveKit est un **JWT signé** par `API_SECRET`, valable **2 heures**, portant :

| Droit | Valeur |
|---|---|
| `roomJoin` | `true` |
| `room` | l'id du Thread (une salle = un salon) |
| `canPublish` | **conditionnel** (voir ci-dessous) |
| `canSubscribe` | `true` |
| `canUpdateOwnMetadata` | `true` |

### `canPublish` — durcissement de l'audit `M5`

```ts
const canPublish = !!perm.permissions['WRITE']
    && !(thread.isReadOnly
         && thread.ownerId !== userId
         && !thread.writersId.includes(userId)
         && !perm.permissions['FOLDER_MANAGE']);
```

Le droit de **diffuser** audio/vidéo reflète le modèle de permission du salon texte : un invité ou un non-rédacteur d'un salon en lecture seule ne peut pas diffuser simplement parce que l'accès vocal lui a été accordé. Auparavant, `canPublish` était vrai pour tout le monde.

`requireThreadAccess()` aligne la vérification de la route HTTP sur celle du `join-thread` WebSocket (audit `P4`) — un salon privé ne peut pas être rejoint vocalement en contournant le canal texte.

## 5. Ce que le serveur LiveKit voit malgré l'E2EE

Même en mode E2EE actif, le SFU **doit** lire les en-têtes RTP pour router les flux :

| Donnée | Visible par le SFU ? |
|---|---|
| Contenu audio/vidéo | ❌ Non (si E2EE actif) |
| Identité des participants | ✅ **Oui** (`identity` dans le jeton) |
| Qui parle, quand (`ActiveSpeakersChanged`) | ✅ **Oui** |
| Micro/caméra/partage d'écran activés | ✅ **Oui** |
| Débit, qualité de connexion, couches simulcast | ✅ **Oui** |
| Durée de participation | ✅ **Oui** |
| Adresses IP | ✅ **Oui** |

De plus, `getWSData()` diffuse via le socket Synco les **métadonnées de profil sérialisées** de chaque participant (`JSON.stringify(...user)`), et `voc:update` relaie la liste des participants à toute la salle. L'existence et la composition d'un appel ne sont donc pas confidentielles.

## 6. Optimisations de transport (sans impact cryptographique)

- **Simulcast** : trois couches de qualité publiées (h180/h360/h720 pour la caméra, h360fps15/h720fps15 pour le partage d'écran) ; le SFU ne transmet à chaque spectateur que la couche adaptée à sa bande passante.
- `adaptiveStream` et `dynacast` réduisent la bande passante inutilisée.
- Les événements en rafale (`ActiveSpeakersChanged`, `ConnectionQualityChanged`) sont groupés sur une frame d'animation.
- Volume par participant via un `GainNode` Web Audio, persisté en `localStorage`.

Le simulcast est compatible avec l'E2EE LiveKit : chaque couche est chiffrée indépendamment.

## 7. Modération

Une route d'expulsion existe côté `synco_api`. Un mute forcé côté serveur ne déclenche que `TrackMuted` (pas `LocalTrackPublished/Unpublished`), d'où le `syncLocalState()` explicite côté client pour ne pas afficher un micro « actif » après un mute distant.

⚠️ **Expulser quelqu'un d'un appel ne renouvelle pas la `ThreadKey`** : il reste membre du salon et garde la clé. Le
**retirer du salon**, de l'espace ou de l'organisation l'évince aussi de l'appel et, si le serveur a activé la rotation
(`E2EE_KEY_ROTATION=on`), demande une nouvelle clé. Voir fiche [03](./03-messages-de-salons-threads.md) §10.

## 8. Persistance : aucun audio, une transcription facultative

Pas d'enregistrement audio ou vidéo, pas de modèle Prisma d'historique d'appel. Hors transcription, seules subsistent les métadonnées de présence transitant par le socket.

Depuis le 2026-12-16 (`synco_app` et `synco_api`, branche `recipe/main`), un appel de salon **chiffré** peut être transcrit (guide utilisateur : [Transcription des appels](../02-communication/transcription-des-appels.md)). Le modèle de sécurité :

- **Aucun audio ne quitte l'appareil.** Chaque participant transcrit sa propre piste micro, localement (Whisper via `@huggingface/transformers` dans un Web Worker, WebGPU sinon WASM, détection de parole Silero). Pas de bot serveur, pas de repli vers un service en ligne.
- **Accord par appareil.** Le moteur ne démarre que sur le clic « Accepter » local ; l'état renvoyé par le serveur ne peut que refermer la porte (refus, retrait), jamais l'ouvrir. L'API refuse en plus un segment d'un orateur qui n'a pas accepté (`403 consent_required`) et impose `speakerUserId` = appelant.
- **Clé dédiée.** `TrK_v = HKDF-SHA-256(ThreadKey_v, sel 0x00³², info "synco-call-transcript-v1:<threadId>:<transcriptId>")`, distincte de la clé média et de la clé des messages. Chaque message (brouillon ou phrase définitive) est chiffré en AES-256-GCM, IV aléatoire de 12 octets, format `gcm1:`, avec l'AAD `synco-call-transcript-v1:<orgId>:<threadId>:<transcriptId>:<kind>:<seq>:<speakerUserId>:<keyVersion>` ; clair plafonné à 4 Kio.
- **Canal de données.** Brouillons et phrases passent par `sendText` (sujet `synco-transcript`), chiffrés par Synco sous `TrK` : l'option LiveKit `e2ee` utilisée ici ne chiffre pas les messages de données, d'où ce chiffrement applicatif. Le récepteur ignore un message dont l'orateur (dans l'AAD) n'est pas l'identité LiveKit de l'émetteur.
- **Segments temporaires.** Les phrases définitives sont aussi déposées chiffrées dans l'API (`CallTranscriptSegment`, 6 Kio au plus, 20 000 par transcription, lecture réservée aux participants) pour les arrivants et l'écriture du dossier. Elles sont supprimées à la finalisation, ou par la purge RGPD après 30 jours. Les brouillons ne sont jamais stockés.
- **Rotation.** Démarrer, déposer un segment, créer le dossier et finaliser sont des écritures gardées comme un message (`guardThreadWriteTx`, `409 key_rotation_required` / `key_rotated`). Après une rotation connue, plus rien ne part sous l'ancienne `TrK`, canal direct compris ; une phrase bloquée plus de 5 minutes devient un marqueur « trou ».
- **Participants.** Seule la présence confirmée par LiveKit inscrit un participant (`403 not_in_call` sinon) ; 200 au plus par transcription. Un membre retiré du salon n'est plus destinataire des évènements `voc:transcription`.
- **Dossier final.** Un appareil participant (bail de 5 minutes, renouvelable, repris par un autre à expiration) relit les segments et écrit trois sortes de fichiers Markdown dans `Transcriptions d'appels/<salon>/<dossier de l'appel>`, dans les fichiers du space du salon. Les fichiers sont chiffrés comme tout fichier (DEK par fichier), DEK emballée par la **`ThreadKey` du salon** et non par la clé du space : le fichier porte `threadId`, qui l'emporte sur `workspaceId` pour la résolution de la clé. L'API crée elle-même le dossier de l'appel et y pose les droits dès sa création : `ALLOW` (lecture, écriture, dépôt, suppression) pour chaque participant qui détient la `ThreadKey`, `DENY` pour chaque rôle de l'org. Un contrôle supplémentaire masque le dossier à tout non-participant, **propriétaire de l'org compris**, et réserve sa suppression aux participants.
- **Ce que Synco voit.** Le nom du dossier (salon, date, horaires) est un champ chiffré au repos, lisible par le serveur ; l'existence d'une transcription, ses participants, leurs réponses (accord, refus, appareil incapable) et les métadonnées des segments (orateur, numéro, version de clé, date) sont en clair côté serveur. Le texte ne l'est jamais.
- **Fin de vie.** Le dossier n'expire pas ; il disparaît quand un participant le supprime, ou avec le salon (tout l'arbre du dossier, fichiers ordinaires compris). Un membre retiré du salon, de son space ou de l'org perd ses droits sur le dossier.
- **Modèles téléchargés.** Les modèles Whisper sont téléchargés depuis Hugging Face, à un commit épinglé du dépôt, au premier accord sur l'appareil : Hugging Face voit l'adresse IP de l'appareil à ce moment. ONNX Runtime et la détection de parole sont servis par l'origine de l'app.
- **Hors périmètre.** Salons sans `ThreadKey`, invités, appels privés P2P (fiche [06](./06-appels-prives-p2p.md)) et réunions privées ne sont pas transcrits. Le runtime Synco AI n'y participe pas.

## 9. Comparatif P2P vs LiveKit

| | Appel privé (P2P) | Salon vocal (LiveKit) |
|---|---|---|
| Topologie | Direct, pair-à-pair | SFU centralisé |
| Participants | 2 | N |
| Clé E2EE | ML-KEM-1024 éphémère par appel | Dérivée de la `ThreadKey` (partagée, renouvelée au départ d'un membre si activé) |
| Forward secrecy | ✅ **Oui** | ❌ **Non** |
| Empreinte vérifiable (SAS) | ✅ Oui | ❌ Non |
| Dégradation possible | Navigateur sans surchiffrement ; app ancienne en face | Absence de `ThreadKey` |
| Statut affiché à l'utilisateur | ✅ Oui (icône et code) | ✅ Oui (badge « Chiffré » ou « Non chiffré ») |
| Relais | ❌ Jamais (pas de TURN) | ✅ Toujours (le SFU, auto-hébergé) |
