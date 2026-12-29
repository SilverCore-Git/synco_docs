# Plan de la documentation Synco

Découpage par domaine, ordre de rédaction, état d'avancement et sources à lire. Ce dossier (`docs/_meta/`) n'est ni
dans l'archive embarquée par `synco_app`, ni sur le site.

## Phases du chantier

| Phase | Contenu | Où | État |
|---|---|---|---|
| 1 | Fondations : reprise de `synco_app/doc/` avec son historique, squelette, règles, hook anti-secrets | `synco_docs` | fait |
| 2 | Paquet et release : `check`, `pack` (archive + `manifest.json` + sha256), workflows `check.yml` et `release.yml` | `synco_docs` | fait |
| 3 | Intégration dans l'app : `docs.lock`, `fetch-docs`, `docs:bump`, manifest dans `DocumentationService`, version affichée, `notify-docs` | `synco_app` (`feat/synco-docs`), `synco_api` (`feat/synco-docs-tools`) | fait, en attente de la première release pour `docs:bump` |
| 4 | Site VitePress : thème Synco, barre latérale depuis le frontmatter, stable `/` + aperçu `/next/`, image nginx | `synco_docs` | fait |
| 5 | Rédaction, domaine par domaine (ci-dessous) | `synco_docs` | en cours (étape 1) |

## Rédaction : ordre et état

Une branche par domaine (`docs/socle`, `docs/synco-ai`…), un commit par chapitre, relecture par l'utilisateur avant
le domaine suivant. Chaque domaine supprime les anciens chapitres qu'il remplace.

| Étape | Domaine | Dossier | Remplace | État |
|---|---|---|---|---|
| 1 | Socle de l'app (sans les modules) | `01-prise-en-main/`, `02-communication/` | `01-demarrage.md`, `02-espaces-et-threads.md`, `03-appels-vocaux-et-visio.md` | en relecture (branche `docs/socle`, vérifié sur `synco_app` 68708d259e et `synco_api` e58589310c) ; transcription des appels ajoutée le 2026-12-21 (`synco_app` c29b2fa6, `synco_api` 5650ba98) |
| 2 | Synco AI (refonte : fournisseurs, passerelle, runtime), d'après `recipe/main` (décision du 2026-12-15) | `03-synco-ai/` | `06-assistant-ia.md` (faux : ne parle que des modèles locaux) | rédigé le 2026-12-16 (`synco_app` 9c6ca734, `synco_api` f65dd4e, `synco_ai_runtime` a3071cbd, `Synco_AI_Gateway` 38516ad3) |
| 3 | Modules : Fichiers, Tâches, Agenda | `04-fichiers/`, `05-taches/`, `06-agenda/` | `04-fichiers-et-stockage.md`, `05-gestion-des-taches.md` | Tâches et Fichiers rédigés le 2026-12-21 avec captures (branches `docs/taches` et `docs/fichiers`, `synco_app` c29b2fa6, `synco_api` 5650ba98) ; Agenda à faire |
| 3 bis | Module Tableau blanc (tableaux personnels, fichiers `.excalidraw` collaboratifs) | `07-tableau-blanc/` | — | rédigé le 2026-12-15 (`synco_app` 9c6ca734, `synco_api` f65dd4e) |
| 4 | Intégrations : Webhooks, Synco Extension | `08-webhooks/`, `09-extension/` | `08-webhooks.md` | à faire |
| 5 | Administration (org, SAV, instance) | `10-administration/` | `07-parametres-organisation.md` | paramètres de l'organisation rédigés le 2026-12-22 avec captures, d'après **`feat/settings-redesign`** (`synco_app` 28897bf4, `synco_api` f9aa468 local), branche `docs/administration` ; pages Synco AI, SAV et instance à faire |
| 6 | Passe transverse : accueil, glossaire, FAQ, liens croisés, relecture de `securite/` | `index.md`, `glossaire.md`, `faq.md`, `securite/` | `index.md` (ancien) | à faire |

Le 2026-12-14, les anciens chapitres non réécrits (`04-fichiers-et-stockage.md`, `05-gestion-des-taches.md`,
`06-assistant-ia.md`, `07-parametres-organisation.md`, `08-webhooks.md` et l'ancien `index.md`) ont été retirés à la
demande de l'utilisateur. Leur contenu reste dans l'historique git (`git show af241d2:docs/<fichier>`) : s'en servir
comme point de départ, à revérifier, lors de la rédaction des domaines 2 à 5.

## Arborescence cible

```
docs/
  index.md                          Accueil du centre d'aide
  glossaire.md                      Organisation, espace, catégorie, salon, DM, module, PIN…
  faq.md

  ── SOCLE (toujours présent : messagerie, vocal et appels ne sont pas désactivables) ──
  01-prise-en-main/
    index.md
    presentation.md                 Démarrer — ce qu'est Synco, concepts, modules activables
    compte-et-connexion.md          Démarrer — connexion (via l'API, aucun écran Keycloak), connexion desktop, déconnexion, suppression de compte
    comprendre-le-chiffrement.md    Démarrer — le chiffrement en schémas : message, clé de salon, départ d'un membre, accès aux clés, ce que Synco voit
    chiffrement-premiere-config.md  Démarrer — PIN, Synco Extension comme coffre, clé de récupération, passage en v4
    nouveau-chiffrement.md          Démarrer — passer au chiffrement post-quantique (v5) : quand, effets, appareils, nouvelle clé de récupération
    organisations.md                Démarrer — choisir, créer, rejoindre par invitation (/invite/:code), quitter ; Spacebar
    interface.md                    Se repérer — Spacebar, barre des salons, barre des membres, barre du haut, onglets, menu contextuel, raccourcis
    accueil-organisation.md         Se repérer — cartes : notifications, tâches, prochains événements, espaces actifs, heures à venir
    notifications.md                Se repérer — centre de notifications, sourdine, push
    profil-et-reglages.md           Mon compte — fenêtre Réglages : Mon profil, Apparence, Notifications, Rapports
    appareils-et-securite.md        Mon compte — Réglages › Appareils et Sécurité, alertes de changement de clé
    mes-donnees.md                  Mon compte — export et contrôle de ses données (RGPD)
    applications.md                 Aide — web, bureau (Tauri), mobile (Android/iOS), mises à jour
    support.md                      Aide — ouvrir et suivre un ticket SAV (côté membre)
    depannage.md                    Aide — bannières (connexion, version minimale, limite de débit), bannissement

  02-communication/
    index.md
    espaces-et-categories.md        Organiser — créer, réglages d'espace (Général, Membres, Permissions, Webhooks), recherche
    salons.md                       Organiser — salons texte et vocaux, création, réglages, sourdine
    messages.md                     Écrire — Markdown, mentions, réactions, réponses, transfert, pièces jointes, aperçus de liens
    messages-prives.md              Écrire — conversations privées (DM)
    sessions-ephemeres.md           Écrire — conversations sans persistance
    salons-vocaux.md                Parler — rejoindre, micro, caméra, partage d'écran, menu ⋯, barre de l'appel, badge E2EE
    transcription-des-appels.md     Parler — transcription locale des appels de salon chiffrés, accord, dossier, droits (2026-12-21)
    appels-prives.md                Parler — appels P2P 1-à-1, appel entrant, empreinte de vérification
    invites-vocaux.md               Parler — lien vocal pour une personne extérieure (/invite/vocal/:code)

  ── MODULES (activables par organisation : ai, files, todo, agenda, whiteboard) ──
  03-synco-ai/
    index, premiers-pas, conversations, actions-et-validation, dock-agent, mode-runtime, memoire,
    reglages-utilisateur, confidentialite                    Utiliser
    fournisseurs-et-modeles, administration                  Administrer
    runtime (avec la passerelle)                             Auto-héberger
  04-fichiers/   index, parcourir-et-organiser, envoyer-et-telecharger (transferts compris), apercu-et-edition,
                 partager-un-fichier (liens de téléchargement), recevoir-un-partage, filigrane   Utiliser
                 droits-et-acces, stockage-et-liens (quota, Paramètres › Liens de partage)    Administrer
                 (les statistiques de fichiers vont dans 10-administration/statistiques)
  05-taches/     index, tableaux-des-taches, creer-une-tache, detail-d-une-tache, tags-filtres-et-recherche,
                 archives                                                   Utiliser
                 droits-et-permissions                                      Administrer
                 (les statistiques de tâches vont dans 10-administration/statistiques)
  06-agenda/     index, vues, evenements, calendriers-externes, partage-et-acces
  07-tableau-blanc/ index, tableaux-personnels, tableaux-dans-les-fichiers           Utiliser

  ── INTÉGRATIONS ──
  08-webhooks/   index, creer-un-webhook (utilisateur), api (développeur : HMAC, E2EE), librairie-synco-wh, depannage
  09-extension/  index, installation, coffre-de-cles, actions-de-page (masquées pour l'instant dans l'extension : le dire)

  ── ADMINISTRATION ──
  10-administration/
    index, configuration, profil, modules                                     Organisation
    membres, invitations, roles-et-permissions                                Personnes
    (pages Synco AI : à écrire, en reprenant 03-synco-ai/administration)      Synco AI
    stockage, liens-de-partage                                                Fichiers
    webhooks                                                                  Intégrations
    statistiques                                                              Statistiques
    sav-moderateurs                                                           SAV
    administration-instance                                                   Instance

  ── SÉCURITÉ (rapport du 28/09/2026, conservé ; relu en étape 6 ; revu le 29/12/2026 pour l'E2EE v5) ──
  securite/      README + chapitres 01 à 13, runtime-synco-ai (14), 15-e2ee-v5-post-quantique

  _meta/         plan.md, conventions.md, dev/ (android-dev.md, recette-syncoai-refonte.md)
```

Le nom après le tiret est la valeur du champ `group`.

## Sources à recouper par domaine

Chemins relatifs à chaque dépôt (organisation GitHub `SilverCore-Git`). App : `synco_app`, depuis `main` sauf mention.

| Domaine | Code / doc à lire |
|---|---|
| Socle | `src/router.ts`, `src/views/OrgsSelection`, `src/views/OrgSpace/components/layouts`, `src/components/{layout,overlay,settings,windows,e2ee,Notifications,profile}`, `src/views/MyData`, `src/views/Support`, `synco_keyguard` (PIN) |
| Communication | `src/views/OrgSpace/views/{ThreadView,ChatView,VoiceThreadView,PrivateMeetView}.vue`, `components/common`, `components/peer`, `src/views/GuestVoiceView.vue`, `SpaceSettings.vue` |
| Transcription des appels | App : `src/composables/useCallTranscription.ts`, `src/components/voice/**`, `src/services/callTranscript/**`, `src/assets/utils/voicePrefs.ts` ; API : `src/routes/callTranscriptions.ts`, `src/services/callTranscripts/**`, `src/routes/LiveKit.ts`, `src/privacy/{catalog,purgeTasks,accountDeletion}.ts` ; conception (carte du code, pas une source) : `vibe/features/CALL_TRANSCRIPTION_*.md` de `synco_app` |
| Synco AI | branche `feature/syncoai-refonte` : `OrgAI.vue`, `components/ai`, `components/agentDock`, `components/windows/AiSettings.vue`, `settings/views/{AISettings,AISecuritySettings,AIRuntimeSettings}.vue`, `src/services/{agent,aiRuntime,ai*}` ; `synco_ai_runtime/README.md` et `docs/**` ; `Synco_AI_Gateway/readme.md` |
| Fichiers | `SpaceFiles.vue`, `components/SpaceFiles`, `components/popup/{FileViewer,CreateNewFile,EditFile,EditFolder,WatermarkFile,VerifyWatermark}.vue`, `components/permissions/ManageAccessModal.vue`, `components/shareLinks/**`, `components/overlay/TransfersPanel.vue`, `views/Shared/SharedWithMe.vue`, `share/src/SharePage.vue`, `settings/views/{StorageSettings,LinksSettings}.vue`, `services/transfers`, `assets/utils/{textFileFormats,watermark}.ts` ; API : `src/services/filesService.ts`, `src/cdn/{fileAccess,uploadTarget,storageQuota,cdnTransfers}.ts`, `src/services/itemAccessService.ts`, `src/services/shareLinks/**` ; `synco_cdn` |
| Tâches / Agenda | `Tasks*.vue`, `components/SpaceTasks`, `TaskPanel`, `composables/useTask*.ts`, `assets/utils/task*.ts`, `components/popup/TaskTagPicker.vue`, `config/permissions.config.ts`, `views/Agenda` ; API : `src/routes/tasks.ts`, `src/services/tasksService.ts` |
| Webhooks | `docs/08-webhooks.md` (ancien), `synco_api/doc/webhook/*`, `synco_wh/docs/guide.md` |
| Extension | `synco_extension/README.md`, `synco_extension/doc/*` |
| Administration | `views/settings/settings.ts` (registre des pages), `settings/views/**`, `settings/setup/**`, `settings/orgModules.ts`, `settings/roleRank.ts`, `components/CanalBar/SettingsSearch.vue`, `config/permissions.config.ts`, `src/views/admin`, `SupportPanel*.vue` ; API : `roleService.ts`, `orgInvites.ts`, `membershipRevocation.ts`, `itemAccessService.ts`, `webhookService.ts`, `shareLinks/**`, `stats*` |

## Refonte des paramètres (`feat/settings-redesign`)

La section Administration décrit la refonte des paramètres, pas encore fusionnée dans `recipe/main`. Quand elle le
sera, reprendre dans les autres chapitres :

- les chemins **Paramètres › Paramètres généraux › Modules & Fonctionnalités** → **Paramètres › Modules**
  (`05-taches/index`, `04-fichiers/index`, `07-tableau-blanc/index`) ;
- **Paramètres › Rôles & Permissions** → **Paramètres › Rôles et permissions** (`05-taches/droits-et-permissions`,
  `04-fichiers/droits-et-acces`) ;
- les rôles système OWNER, ADMIN, MEMBER, GUEST → **Propriétaire**, **Administrateur**, **Membre**, **Invité** ;
- « seul l'administrateur de l'instance peut ajouter un module » → **Modules › À ajouter** (encore « bientôt
  disponible ») ;
- `04-fichiers/stockage-et-liens` → renvoyer vers `10-administration/stockage` et `liens-de-partage` (pages
  refaites : **Prolonger**, onglets, **Changer de forfait**) ;
- les pages Synco AI des paramètres (5 pages) → `03-synco-ai/administration` et `fournisseurs-et-modeles`.

Ne pas publier cette section avant la fusion de la refonte dans `synco_app`.

## Captures d'écran

Site seulement (voir `conventions.md`). Les scènes sont dans `captures/harness/scenes/<module>/`. L'app embarquée
retire les images de la doc (`docBody()`, PR `synco_app` #91) : **cette PR doit être fusionnée avant le
`docs:bump` qui embarquera le premier chapitre illustré**, sinon l'aperçu de doc dans l'app afficherait des images
cassées.

Chapitres illustrés hors Administration (2026-12-22, `recipe/main` c29b2fa6) : `01/accueil-organisation`,
`interface`, `profil-et-reglages`, `appareils-et-securite`, `notifications` ; `02/espaces-et-categories`
(permissions d'un space), `messages` (liste de messages seule), `salons-vocaux` ; `03/premiers-pas`, `dock-agent`,
`reglages-utilisateur` ; `04/apercu-et-edition` ; `05/tags-filtres-et-recherche` ; `07/tableaux-personnels`.
Volontairement sans capture : chapitres de concepts ou de procédure courte, et les pages Synco AI des paramètres
(`03/administration`, `fournisseurs-et-modeles`), à réécrire d'après la refonte avant toute capture.

Simulations du banc (`captures/harness/mocks/`) : `sfetch`, `keycloak`, la socket (`fireSocket` pour un évènement
reçu, `answerSocket` pour un accusé), et des simulations **partielles** qui réexportent le vrai module et n'en
remplacent qu'une fonction : `aiRuntimeUi`, `downloadFile`, `e2eeV4/session`, `e2eeV4/runtime`,
`deviceVault/localDevice`, `whiteboard/boardController`. Les appels n'ont pas besoin de simulation : l'état de
`useLiveKit` se remplit depuis la scène. Une scène importe `../../mocks/…`, jamais `@/…` d'un module simulé (le
remplacement ne s'applique pas aux imports du banc).

## Versionnage (rappel)

- Release `vX.Y.Z` de la doc à chaque push sur `main` touchant `docs/` (version initiale `v1.0.0`).
- `synco_app/docs.lock` fige la version embarquée ; on la monte par PR avec `bun run docs:bump [version]` après chaque
  merge d'un domaine, sur la branche de l'app concernée.
- Tag `app/vA.B.C` posé ici à chaque release de l'app ; le site stable suit le plus récent.

## Synchronisation avec le code

Après chaque domaine fusionné, la doc se tient à jour avec le prompt [`synchroniser.md`](./synchroniser.md) : il lit
l'historique git des dépôts depuis le dernier commit répercuté (`sync.json`) et met à jour les chapitres touchés.
