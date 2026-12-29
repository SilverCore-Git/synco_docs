# 06 — Appels privés en pair-à-pair (P2P)

| | |
|---|---|
| **Date** | 2026-09-28 — revu le 2026-12-29 (échange de clés `kx2`, E2EE v5) |
| **Fichiers clés** | [`synco_app/src/composables/useSecurePeer.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/composables/useSecurePeer.ts), [`callKeyAgreement.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/callKeyAgreement.ts), [`kx2.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/kx2.ts), [`frameCrypto.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/frameCrypto.ts), [`synco_app/src/assets/utils/peerConfig.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/peerConfig.ts), [`synco_app/src/components/peer/CallOverlay.vue`](https://github.com/SilverCore-Git/synco_app/blob/main/src/components/peer/CallOverlay.vue) |
| **Infrastructure** | Serveur de signalisation PeerJS (auto-hébergé), STUN Google |
| **Statut** | ✅ **E2EE, double couche** quand le navigateur permet le surchiffrement — le média n'est pas stocké et ne passe pas par `synco_api` |

---

## 1. Ce que couvre ce chapitre

Les **appels vocaux et vidéo 1-à-1** lancés depuis une conversation privée (DM). À distinguer des **salons vocaux de Thread**, qui passent par un SFU LiveKit — voir fiche [07](./07-salons-vocaux-livekit.md).

## 2. Architecture

```
  Alice ◀════════ flux média direct (WebRTC) ════════▶ Bob
    │                                                   │
    └──── signalisation SDP/ICE ──▶ PeerJS ◀────────────┘
                                      │
                             STUN (Google) pour la découverte NAT
```

`synco_api` ne voit **jamais** le flux média. Il n'intervient que pour :
- le socket d'application (notification d'appel entrant, `call:cancelled`) ;
- la résolution de l'identité (le `peerId` est le `sub` Keycloak).

### ⚠️ Pas de TURN — choix explicite

[`peerConfig.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/peerConfig.ts) configure **uniquement du STUN**, sans serveur TURN :

> « Volontairement STUN-only, sans serveur TURN : PeerJS retombe sinon sur sa config par défaut, qui inclut le serveur TURN public `turn.peerjs.com` — un relais tiers accepterait de faire transiter le trafic si la connexion directe échoue, ce qui contredit la promesse "peer-to-peer" affichée à l'utilisateur. »

**Conséquence assumée : un appel qui aboutit est garanti direct. Sur les topologies réseau nécessitant un relais (NAT symétrique des deux côtés, pare-feu d'entreprise restrictif), l'appel échoue purement et simplement.**

C'est un arbitrage confidentialité > disponibilité. Il doit être connu du support : l'échec d'appel n'est pas toujours un bug.

## 3. Trois couches de chiffrement du média

| Couche | Mécanisme | Qui la fournit | Portée |
|---|---|---|---|
| 1 | **DTLS-SRTP** | WebRTC, automatique, non désactivable | Chiffre le transport entre les deux pairs |
| 2 | **Surchiffrement AES-GCM par trame** | Synco | Chiffre l'audio et la vidéo *à l'intérieur* de SRTP, avec une clé ML-KEM-1024 |
| 3 | **Canal de contrôle** | Canal `secure-control` | Échange de clés, renégociation, raccrochage. Protégé par DTLS seulement |

La couche 2 fait la valeur ajoutée : un intermédiaire capable de terminer DTLS ne verrait que des trames AES-GCM. C'est
aussi elle, et elle seule, qui garantit la résistance à un ordinateur quantique. Certains navigateurs utilisent ML-KEM
dans DTLS, mais pas tous, et l'app ne peut pas le vérifier.

## 4. Accord de clé : ML-KEM-1024 éphémère (kx2)

L'appelant tire une **paire ML-KEM-1024 neuve à chaque appel**, sans lien avec l'identité du compte. L'échange se fait en
trois messages sur `secure-control` :

```
1. appelant → appelé   KX2_OFFER    clé publique ML-KEM ; engagement sur un aléa nI
2. appelé → appelant   KX2_ANSWER   chiffré ML-KEM ; aléa nR ; confirmation de clé
3. appelant → appelé   KX2_FINISH   nI révélé ; confirmation de clé

clé de session = HKDF-SHA256(secret ML-KEM, lié à tout l'échange)   → AES-GCM 256
```

- **L'engagement** interdit à un intermédiaire de chercher deux codes de vérification identiques : il est lié à ses
  valeurs avant de connaître celles d'en face.
- **La confirmation de clé** est nécessaire parce qu'un chiffré ML-KEM altéré ne lève pas d'erreur : il donne une autre
  clé. « Chiffré » n'est affiché qu'après cette confirmation.

### Confidentialité persistante (forward secrecy)

La graine de la paire est effacée dès que la clé de session est établie. La compromission ultérieure des clés d'un compte
**ne permet pas** de déchiffrer un appel passé.

### Face à une app ancienne

Une app antérieure à cet échange demande l'ancien accord **ECDH P-256**. L'app à jour lui répond, l'affiche (« L'app de
votre correspondant n'est pas à jour ») et désactive la vérification du code. Elle ne propose jamais cet ancien échange
d'elle-même et le refuse dès qu'un message `kx2` a été reçu. Un intermédiaire peut donc provoquer ce repli, mais pas sans
que l'avertissement s'affiche.

## 5. Protections du protocole de poignée de main

| Attaque | Défense |
|---|---|
| **Rejeu** | Horodatage obligatoire, fenêtre de **30 secondes**. Chaque message de l'échange n'est accepté qu'une fois |
| **Confusion de session / détournement** | `callId` obligatoire et comparé à celui de la session courante ; il entre aussi dans la dérivation |
| **Intermédiaire** | Engagement préalable et code de vérification (§7) |
| **Chiffré altéré** | Confirmation de clé dans les deux sens |
| **Blocage de la négociation** | Délai de garde de **10 secondes** (`KEY_EXCHANGE_TIMEOUT`). L'appel n'est alors pas chiffré par Synco, le son et la vidéo ne sont pas transmis, et le panneau de sécurité le dit |
| **Trame envoyée avant la clé** | La trame est **abandonnée**, jamais transmise en clair |

Le dernier point est important : le pipeline **préfère perdre des trames plutôt que d'en émettre une non chiffrée**. Il ne
vaut que si le surchiffrement est disponible (§6).

## 6. Surchiffrement par trame — Insertable Streams

```
audio : IV (12 octets) ‖ AES-GCM(clé de session, trame)
vidéo : en-tête VP8 ‖ IV (12 octets) ‖ AES-GCM(clé de session, reste ; en-tête authentifié)
```

Chaque trame a son propre IV aléatoire. Deux API du navigateur permettent ce traitement : `createEncodedStreams` (Chrome)
et `RTCRtpScriptTransform` (Firefox, Safari), avec le même format de trame.

La caméra et le partage d'écran, ajoutés en cours d'appel, sont surchiffrés aussi. L'en-tête VP8 (10 octets pour une image
clé, 3 sinon) reste lisible, car le navigateur qui reçoit en a besoin : il révèle le type et les dimensions de l'image,
et il est authentifié. Avec une app ancienne en face, la vidéo n'est protégée que par DTLS-SRTP.

### ⚠️ Dégradation si l'API n'est pas supportée

Si le navigateur n'offre aucune des deux API, l'appel n'a que la protection DTLS-SRTP. Le panneau **Sécurité de l'appel**
le dit : « Votre navigateur ne permet pas le second chiffrement de Synco ». Le code de vérification reste utile, car il
couvre les empreintes DTLS.

> Essais réels au 2026-12-29 : Chrome, Firefox, Chrome sur Android (émulateur) et l'app de bureau Linux. Safari, iOS,
> macOS et Windows n'ont pas été essayés.

## 7. Empreinte de vérification (SAS)

Le code compte **12 chiffres**. Il dépend de tout l'échange de clés et des **empreintes DTLS** des deux côtés. Les deux
correspondants le lisent **de vive voix** : identique des deux côtés, personne ne s'est interposé, ni sur l'échange de
clés, ni sur DTLS. Grâce à l'engagement (§4), un intermédiaire n'a qu'un essai, avec une chance sur 10¹².

`SecurityStatus` porte notamment :
- `encrypted` — la clé partagée est établie et confirmée ;
- `authenticated` — l'utilisateur a **manuellement confirmé** le code ;
- `mediaE2EE` — les trames sont surchiffrées ;
- `legacy` — app ancienne en face : pas de code, vérification impossible.

`authenticated` reste à `false` tant que personne n'a vérifié. **Un appel non vérifié n'est pas protégé contre un serveur
de signalisation malveillant** : la clé de l'appel n'est pas signée par l'identité du compte.

## 8. Renégociation manuelle

PeerJS ne réagit jamais à l'événement `negotiationneeded` (son négociateur interne ne l'écoute pas). Une piste vidéo ajoutée en cours d'appel (activation de la caméra, partage d'écran) ne serait donc jamais réellement négociée.

Synco renégocie lui-même via les messages `RENEGOTIATE_OFFER` / `RENEGOTIATE_ANSWER` **sur le canal `secure-control`**, protégé par DTLS — la nouvelle offre SDP ne repasse pas par le serveur de signalisation. Ces messages ne sont pas rechiffrés avec la clé de session. Leur authenticité est donc celle de DTLS, que le code du §7 permet de vérifier.

## 9. Fin d'appel et anti-blocage

| Situation | Mécanisme |
|---|---|
| Raccrochage d'un appel établi | Message `HANGUP` sur `secure-control` |
| Annulation **avant** décrochage | Événement socket `call:cancelled` (PeerJS ne relaie rien dans ce cas) |
| Personne ne décroche | `CALL_RING_TIMEOUT` = 30 s, puis abandon automatique et notification « appel manqué » |
| Blip réseau | `peerReconnector` reprogramme une reconnexion (PeerJS ne se reconnecte pas seul) |

## 10. Ce que le serveur sait quand même

Bien que le média soit entièrement E2EE et jamais stocké :

| Donnée | Connue du serveur ? |
|---|---|
| Contenu audio/vidéo | ❌ **Non** |
| Qui appelle qui | ✅ **Oui** (socket d'appel, notification) |
| Quand, et combien de temps | ✅ **Oui** (début via signalisation, `call:cancelled`) |
| Adresses IP des deux pairs | ✅ **Oui** (serveur de signalisation + candidats ICE) |
| Existence d'une piste vidéo | ⚠️ Partiellement (SDP échangé lors de la négociation initiale) |

Le serveur de signalisation PeerJS voit la **négociation SDP/ICE initiale en clair** — donc les adresses IP publiques et locales des deux participants. Seules les **renégociations ultérieures** passent par `secure-control`.

## 11. Aucune persistance

Rien n'est enregistré : ni flux, ni transcription, ni métadonnée d'appel en base. Il n'existe **aucun modèle Prisma d'historique d'appel P2P**. Les traces sont volatiles (journaux du serveur de signalisation, notifications éphémères).
