# 12 — Périmètre, limites et modèle de menace

| | |
|---|---|
| **Date** | 2026-09-28 — revu le 2026-12-29 (rotation, récupération, E2EE v5) |
| **Objet** | Ce que le chiffrement de Synco protège, ce qu'il ne protège pas, et les écarts entre la promesse affichée et la réalité du code |

---

## 1. Modèle de menace — synthèse

| Adversaire | Messages de salon | DM | Fichiers d'espace | Fichiers hors espace | Appels | Tâches / Agenda | Sessions éphémères |
|---|---|---|---|---|---|---|---|
| **Écoute réseau passive** | ✅ Protégé | ✅ | ✅ | ✅ (TLS) | ✅ | ✅ (TLS) | ✅ |
| **Vol de dump / sauvegarde SQL** | ✅ | ✅ | ✅ | ✅ | n/a | ✅ | n/a |
| **Vol du disque de stockage** | ✅ | ✅ | ✅ | ✅ | n/a | ✅ | n/a |
| **Admin infra Synco (accès `.env`)** | ✅ **Protégé** | ✅ | ✅ | ❌ **Exposé** | ✅ | ❌ **Exposé** | ✅ |
| **Compromission applicative de `synco_api`** | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ |
| **Serveur servant un client JS modifié** | ❌ **Exposé** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Réquisition judiciaire (contenu)** | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ |
| **Réquisition judiciaire (métadonnées)** | ❌ **Exposé** | ❌ | ❌ | ❌ | ❌ | ❌ | ⚠️ partiel |
| **Ancien membre ayant conservé une clé** | ⚠️ Selon la rotation (§2.2) | n/a | ⚠️ Selon la rotation | n/a | ⚠️ | n/a | ✅ |
| **Appareil de l'utilisateur compromis** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

Le risque d'un futur ordinateur quantique est traité à part, au §2.6.

## 2. Les limites structurelles

### 2.1 L'E2EE livré par le web

Synco est une application web. **Le serveur sert le JavaScript qui manipule les clés.** Un serveur malveillant peut livrer un client modifié qui exfiltre la clé privée au prochain déverrouillage.

C'est la limite fondamentale, commune à tout E2EE web (Proton, Tutanota, WhatsApp Web…). Elle est partiellement atténuée par :

- les **binaires Tauri (desktop)** et **Capacitor (mobile)**, où le code est empaqueté et signé, donc non remplaçable à chaud par le serveur ;
- l'absence de mécanisme de mise à jour silencieuse du code cryptographique dans ces binaires.

➡️ **Recommandation de communication : la garantie E2EE est nettement plus forte sur les applications desktop/mobile que dans le navigateur.** C'est un argument produit, pas seulement une nuance technique.

### 2.2 Rotation des clés : partielle, et soumise à un réglage

La rotation des clés de salon et d'espace existe, mais **seulement si le serveur a `E2EE_KEY_ROTATION=on`**.

| Clé | Renouvelée quand ? |
|---|---|
| `ThreadKey`, `WorkspaceKey` | Départ, retrait ou suppression d'un membre ; passage à la v5 |
| `DMConversationKey` | Une fois les deux participants en v5 |
| `AiSessionKey` | ❌ Jamais. Rescellée à la migration v5, pas renouvelée |
| `OrgKey` | ❌ Jamais (modèle quasi inutilisé côté client) |
| Clés serveur (`PRISMA_FIELD_ENCRYPTION_KEY`…) | ❌ Jamais |

**Conséquences concrètes :**

1. **Avec la rotation**, un ancien membre ne peut pas ouvrir ce qui est écrit après la nouvelle clé. Il garde la valeur de
   l'ancienne clé pour le passé.
2. **Sans la rotation**, un retrait reste une révocation applicative. Le serveur supprime les copies de clé du membre et
   ne lui sert plus rien. Mais s'il a gardé la clé et obtient le ciphertext autrement, il peut lire aussi la suite.
3. **La rotation dépend du serveur.** C'est lui qui la demande : un serveur malveillant peut ne jamais le faire.
4. **Pas de confidentialité persistante** (*forward secrecy*) sur les contenus stockés : la compromission des clés privées
   d'un compte ouvre **rétroactivement tout son historique**. C'est voulu, pour que l'historique reste lisible.

Les seules exceptions offrant une vraie forward secrecy : les **appels P2P** et les **sessions éphémères**, avec une paire
ML-KEM jetable à chaque fois.

### 2.3 Récupération de compte impossible sans l'utilisateur

Pas de séquestre de clé, pas de clé de récupération d'organisation, pas de partage de secret entre administrateurs.
**Synco ne peut pas restaurer un compte.**

À partir de la v4, l'utilisateur a jusqu'à trois moyens de retrouver son historique : un autre appareil relié, sa clé de
récupération, et un code PIN de récupération facultatif. **S'il perd les trois, la perte est définitive.** Pour un compte
antérieur à la v4, oublier le PIN suffit.

Le réajout à un salon par un administrateur redonne l'accès aux clés qu'un pair détient encore. Il ne rouvre pas les
messages privés.

C'est une propriété de sécurité correcte, mais c'est le **principal risque opérationnel** du produit. Un déploiement en
entreprise doit le documenter explicitement auprès des utilisateurs.

### 2.4 Métadonnées non protégées

L'E2EE protège le **contenu**, jamais les **métadonnées**. Le serveur (et donc quiconque le compromet ou l'y contraint) connaît :

- **le graphe social complet** : qui parle à qui, dans quel salon, dans quelle organisation ;
- **la chronologie complète** : horodatage de chaque message, édition, réaction, appel, connexion ;
- **le volume** : nombre de messages, taille de chaque fichier, nombre d'index de recherche par salon ;
- **les réactions emoji** : en clair, non chiffrées du tout ;
- **les mentions** : les jetons `<@:id>` sont extraits et envoyés en clair (`MessageReference`) ;
- **les types MIME et tailles de fichiers** ;
- **tout l'agenda** : horaires, durées, récurrences, participants ;
- **la présence** : qui est en ligne, quand, sur quel appareil.

Une analyse de trafic sur ces seules métadonnées est souvent aussi révélatrice que le contenu.

### 2.5 Dépendance au client en ligne pour la distribution de clés

La `ThreadKey` d'un nouveau membre est redistribuée **par un pair connecté** (`request-thread-keys` / `distribute-thread-keys`). Si aucun membre détenteur de la clé n'est en ligne, le nouveau membre reste bloqué.

Même logique pour la `WorkspaceKey` : son bootstrap nécessite qu'un administrateur ouvre l'espace. Une rotation attend de
même l'appareil d'un membre, et l'écriture reste suspendue jusque-là.

### 2.6 Ordinateur quantique : « enregistrer maintenant, déchiffrer plus tard »

RSA, ECDSA et ECDH ne résisteraient pas à un ordinateur quantique assez puissant. Un attaquant peut copier aujourd'hui des
données chiffrées et attendre. La v5 y répond **pour la suite**, pas pour le passé :

- ce qui a été scellé en RSA et copié avant la migration reste exposé ;
- une conversation privée avec un compte non migré reste protégée par RSA, même après l'échéance ;
- la récupération par PIN et les webhooks gardent des courbes P-256.

La liste complète est dans la fiche [15](./15-e2ee-v5-post-quantique.md).

## 3. Les dégradations silencieuses

Ce sont les points où le code **annonce** ou **laisse croire** à un chiffrement qui n'a pas lieu. Classés par gravité.

| # | Dégradation | Où | Signalé à l'utilisateur ? | Gravité |
|---|---|---|---|---|
| 1 | Salon vocal LiveKit **sans `ThreadKey`** → salle non E2EE | [`useLiveKit.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/composables/useLiveKit.ts) | ✅ Badge « Non chiffré » | 🟠 Moyenne |
| 2 | ~~Upload de fichier : repli SSE si le chiffrement échoue~~ — **corrigé (01/10/2026)** : sans clé, l'envoi échoue, aucun fichier n'est stocké en clair | [`chunkedUpload.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/services/transfers/chunkedUpload.ts) | — | — |
| 3 | ~~Fichiers en salon d'accueil d'organisation jamais E2EE~~ — **corrigé (01/10/2026)** : chiffrés avec la `ThreadKey` du salon | [`fileKeys.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/fileKeys.ts) | — | — |
| 4 | Appels P2P dans un navigateur **sans API de surchiffrement** → DTLS-SRTP seul | [`useSecurePeer.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/composables/useSecurePeer.ts) | ✅ Panneau « Sécurité de l'appel » | 🟠 Moyenne |
| 5 | `DMMessage.isE2EE = false` → contenu affiché en clair | [`ChatView.vue`](https://github.com/SilverCore-Git/synco_app/blob/main/src/views/OrgSpace/views/ChatView.vue) | ✅ Mention « Non chiffré » | 🟡 Faible |
| 6 | ~~OnlyOffice désactive définitivement l'E2EE du fichier~~ — **supprimé (01/10/2026)** avec OnlyOffice | — | — | — |
| 7 | ~~Session IA `local`/`custom` enregistrée en clair après un échec~~ — **corrigé** : l'enregistrement est refusé | [`AIService.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/services/AIService.ts) | — | — |
| 8 | Webhook actif sur un salon → messages lisibles par le serveur | `Message.isWebhook` | ✅ Mention « Non chiffré » sur chaque message | 🟡 Faible |
| 9 | Appel privé ou session éphémère face à une **app ancienne** → échange ECDH ou RSA, sans code de vérification | [`callKeyAgreement.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/callKeyAgreement.ts), [`meetKeyAgreement.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/meetKeyAgreement.ts) | ✅ Avertissement | 🟠 Moyenne |

### Recommandation transversale

Les appels, les sessions éphémères et les messages en clair affichent maintenant leur état. Reste une dégradation que l'app
**n'affiche pas** : dans un message privé, rien n'indique que la clé de conversation est encore scellée en RSA pour un
correspondant qui n'a pas migré.

## 4. Fuites en clair en base

| Donnée | Modèle | Raison |
|---|---|---|
| **Réactions emoji** | `MessageReaction.emoji`, `DMMessageReaction.emoji` | Pas d'annotation `@encrypted` |
| **Noms de tags** | `Tag.name`, `Tag.color` | Contrainte `@@unique` incompatible avec un chiffrement non déterministe |
| **Payload brut de webhook** | `WebhookMessage.rawPayload` (`Json`) | `prisma-field-encryption` ne couvre pas les `Json` |
| **Appel d'outil IA en attente** | `AiChatSession.pendingToolCall` (`Json`) | Idem |
| **Métadonnées de notification** | `Notification.data`, `metadata` (`Json`) | Idem |
| **Embeds de message** | `Message.embeds` (`Json`) | Idem |
| **Jeton de flux `.ics`** | `AgendaFeedToken.token` | Contrainte `@unique` |
| **Secret HMAC de webhook** | `Webhook.secret` | Pas d'annotation |
| **Tout l'agenda hors titre/description/lieu** | `CalendarEvent.*` | Nécessaire aux requêtes par plage de dates |
| **Tous les champs de filtre des tâches** | `Task.status`, `dueDate`, assignations | Nécessaire aux filtres Kanban |

➡️ **Règle à retenir pour l'équipe : tout champ `Json` échappe au chiffrement en base.** À vérifier systématiquement à chaque ajout de modèle.

## 5. Points d'exposition vers des tiers

| Tiers | Ce qu'il reçoit | Évitable ? |
|---|---|---|
| **Apple (APNS) / Google (FCM)** | Nom de l'expéditeur, nom de l'espace, avatar. **Jamais le contenu.** | Partiellement (notifications silencieuses) |
| **STUN Google** (`stun.l.google.com`) | Adresses IP des participants aux appels | ✅ Oui — STUN auto-hébergé |
| **OpenAI / Mistral / Google** (si ces fournisseurs sont choisis) | **Tout le contenu des conversations IA** | ✅ Oui — mode `gateway` ou `local` |
| **Google Calendar** (si connecté) | Titres, descriptions, lieux, participants des événements synchronisés | ✅ Oui — ne pas connecter |
| **Keycloak** | Identités, authentification | ❌ Non (composant d'infrastructure) |

`ui-avatars.com`, qui recevait le nom des utilisateurs, n'est plus utilisé : l'avatar de repli est généré localement.

## 6. Qualité de l'implémentation cryptographique

### ✅ Points forts

- **Aucun algorithme maison.** WebCrypto côté client, `node:crypto` côté serveur, `@noble/post-quantum` pour ML-KEM et ML-DSA (sans audit indépendant connu), `aes_gcm` (RustCrypto) côté passerelle.
- **Choix d'algorithmes conformes à l'état de l'art** : AES-256-GCM, HKDF-SHA256, ML-KEM-1024 et ML-DSA en v5, RSA-OAEP 4096 et ECDSA P-256 avant.
- **IV jamais réutilisés** : aléatoires, ou comptés sous une clé dédiée (fichiers par morceaux, sessions éphémères). Le code va jusqu'à générer un IV dédié pour le scellement de clé de fichier, avec une justification écrite.
- **Comparaisons en temps constant** (`timingSafeEqual`) partout où un secret est comparé.
- **Clés privées RSA et ECDSA non extractibles** après import. En v5, les graines restent dans un Worker qui ne les rend pas à la page.
- **Clés en mémoire uniquement**, jamais en `localStorage`.
- **Principe « échouer au démarrage plutôt que dégrader »** appliqué à toutes les clés maîtres serveur.
- **AAD liant chaque champ IA à sa position** — protection rare contre le réarrangement de contenu.
- **TOFU sur les clés publiques** avec blocage d'envoi et empreinte vérifiable.
- **Compatibilité ascendante gérée par détection de tag GCM**, pas par un marqueur falsifiable.
- **Un `Debug` Rust qui masque la clé de session** — attention au détail qui évite une fuite par journal.
- **Purge explicite des Blob URL** à la fermeture d'une session éphémère.
- **Code abondamment commenté sur le « pourquoi »**, y compris sur ses propres limites — qualité rare et qui a considérablement facilité cet audit documentaire.

### ⚠️ Points d'attention

1. **Rotation soumise à un réglage du serveur** (§2.2).
2. **MP avec un compte non migré : protection RSA non signalée** (§3).
3. **Incohérence de nommage `nonce`/`iv`** entre `Message` (IV dans `iv`) et `DMMessage` (IV dans `nonce`) — source d'erreur pour toute reprise du code.
4. **Champs `Json` hors périmètre de chiffrement** (§4).
5. **Le vocabulaire « E2EE » est employé pour les webhooks** alors que le serveur déchiffre — à corriger dans les commentaires et la documentation.
6. **Pas d'audit indépendant de la v5** à cette date. Les tests automatisés couvrent les scellés, les signatures, la rotation et les échanges d'appel.
7. **Webhooks legacy à régénérer** (clé publique = clé privée, audit `H4`).
8. **Secrets potentiellement compromis via l'historique Git** avant nettoyage (audit du 10/09/2026) — à rotationner si ce n'est pas déjà fait.

## 7. Chantiers recommandés, par priorité

Faits depuis la première version de cette fiche : rotation des clés, refus d'envoyer un fichier en clair, badge des salons
vocaux, chiffrement des fichiers du salon d'accueil, avatars générés localement, tests des primitives.

| Priorité | Chantier | Justification |
|---|---|---|
| 🔴 1 | **Audit indépendant de la v5** | Protocoles et bibliothèques neufs. |
| 🔴 2 | **Activer la rotation des clés** (`E2EE_KEY_ROTATION`) | Seule façon de rendre la révocation d'accès réelle. Le code existe. |
| 🟠 3 | **Signaler un MP encore protégé par RSA** | L'utilisateur ne peut pas le savoir. |
| 🟠 4 | **Webhooks et récupération par PIN hors des courbes P-256** | Derniers usages durables d'une cryptographie non post-quantique. |
| 🟠 5 | **Chiffrer `rawPayload` et `pendingToolCall`** | Passer ces `Json` en `String` JSON-sérialisé + `@encrypted`, comme `AiChatSession.messages`. |
| 🟡 6 | **Chiffrer les réactions emoji** | Fuite de signal social sur du contenu E2EE. |
| 🟡 7 | **Mode « confidentialité renforcée » pour tâches/agenda** | E2EE en échange de la désactivation des intégrations externes (§9 de la fiche [09](./09-taches-agenda-calendrier.md)). |
| ⚪ 8 | **STUN auto-hébergé** | Retirer Google du chemin de la découverte NAT. |
| ⚪ 9 | **Rotation des clés maîtres serveur** | Utiliser `PRISMA_FIELD_DECRYPTION_KEYS`, déjà supporté par la bibliothèque. |

## 8. Ce qu'il est honnête d'affirmer publiquement

Sur la base de l'état du code au 29 décembre 2026 :

✅ **Affirmations exactes**
- « Les messages de vos salons et vos messages privés sont chiffrés de bout en bout. »
- « Les fichiers de vos espaces de travail sont chiffrés de bout en bout. »
- « Vos appels privés sont chiffrés de bout en bout, en pair-à-pair, sans relais tiers. »
- « Vos sessions éphémères ne laissent aucune trace sur nos serveurs. »
- « Toutes vos données sont chiffrées au repos dans notre base de données. »
- « Nous ne pouvons pas lire le contenu de vos messages. »
- « Votre recherche fonctionne sans que nous puissions lire votre index. »

⚠️ **Affirmations à nuancer**
- « Vos appels de groupe sont chiffrés de bout en bout » → **seulement si le salon a une clé**. Un ancien salon sans clé donne un appel non chiffré, signalé par un badge. Un invité par lien ne peut pas rejoindre l'appel d'un salon chiffré.
- « Synco est chiffré de bout en bout » (affirmation globale, telle qu'elle figure dans `synco_app/doc/index.md`) → **les tâches et l'agenda ne le sont pas.**

❌ **Affirmations à éviter**
- « Vos tâches et votre agenda sont chiffrés de bout en bout. » — **faux.**
- « Retirer quelqu'un d'un salon lui coupe l'accès cryptographiquement. » — **vrai seulement avec la rotation activée, et pour la suite**.
- « Synco résiste aux ordinateurs quantiques. » — **faux dit ainsi** : seulement pour les comptes migrés, pas pour le passé, et avec les exceptions de la fiche [15](./15-e2ee-v5-post-quantique.md).
- « Nous ne savons rien de votre activité. » — **faux**, toutes les métadonnées sont visibles.
- « Vos conversations avec l'IA sont privées. » — **dépend entièrement du fournisseur configuré.**

---

## Références croisées

- Campagnes d'audit : [`audits/`](https://github.com/SilverCore-Git/synco_api/tree/main/audits/) — 10/09, 11/09 (`C*`/`H*`/`M*`/`L*`), 14/09 (`N*`), 20/09 (`P*`)
- Documentation utilisateur : [Centre d'aide Synco](../index.md)
- Tests de non-régression sécurité : [`src/security/pentest-2026-09-20.static.test.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/security/pentest-2026-09-20.static.test.ts)
