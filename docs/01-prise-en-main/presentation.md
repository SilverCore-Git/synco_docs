---
title: Présentation de Synco
description: Ce qu'est Synco, ses notions de base (organisation, space, catégorie, thread, message privé, session éphémère), ce que contient toujours une organisation et les modules activables (Fichiers, Tâches, Agenda, Synco AI, Tableau blanc).
order: 1
group: Démarrer
audience: [membre]
module: socle
keywords: [Synco, présentation, c'est quoi, fonctionnalités, organisation, space, espace, catégorie, thread, salon, canal, message privé, DM, session éphémère, module, modules activables, tableau blanc, chiffrement de bout en bout, E2EE]
updated: 2026-12-16
---

# Présentation de Synco

Synco est un espace de travail d'équipe : messagerie, salons vocaux et appels, avec des modules de fichiers, de
tâches, d'agenda, d'assistant IA et de tableau blanc. Les messages sont chiffrés de bout en bout : seuls les membres concernés peuvent
les lire, pas même Synco. Ce chapitre présente les notions à connaître avant de commencer.

## Les notions de base

| Notion | Ce que c'est |
|---|---|
| **Organisation** | L'entreprise ou l'équipe. Elle regroupe ses membres, ses rôles, ses spaces et ses modules. Un même compte peut appartenir à plusieurs organisations. Une organisation compte au maximum 1000 membres. |
| **Space** (espace) | Une partie de l'organisation, pour un service, un projet ou une équipe. Chaque space a ses membres, ses threads et, selon les modules, ses fichiers et ses tâches. |
| **Catégorie** | Un regroupement de threads dans la barre latérale d'un space. |
| **Thread** (salon) | Un fil de discussion. Un thread est textuel ou vocal ; il peut être public dans son space ou privé. |
| **Général** | L'accueil de l'organisation, avec ses propres threads, ouverts à tous les membres sauf s'ils sont privés. |
| **Message privé** | Une conversation à deux, hors des spaces. |
| **Session éphémère** | Une conversation privée sans aucune persistance : rien n'est conservé à sa fermeture. |
| **Rôle** | Un ensemble de permissions donné aux membres : ce qu'ils peuvent voir et faire dans l'organisation et dans chaque space. |

## Ce que contient toujours une organisation

Ces fonctions font partie du socle de Synco et ne se désactivent pas :

- l'accueil de l'organisation et ses threads **Général** ;
- les spaces, leurs catégories et leurs threads textuels ;
- les messages privés et les sessions éphémères ;
- les salons vocaux, avec caméra et partage d'écran ;
- les appels privés à deux ;
- les notifications, le profil et les réglages de chaque membre.

## Les modules activables

Les administrateurs de l'organisation activent ou désactivent des modules dans **Paramètres › Paramètres généraux**,
section **Modules & Fonctionnalités** :

| Module | Ce qu'il apporte |
|---|---|
| **Fichiers** | Le stockage de fichiers de chaque space, chiffré de bout en bout. |
| **Tâches** | Les tâches de chaque space et la vue **Mes Tâches**. |
| **Agenda** | Le calendrier personnel et collaboratif, avec invités, réponses et rappels. |
| **Synco AI** | L'assistant IA de l'organisation (voir [Synco AI](../03-synco-ai/index.md)). |
| **Tableau blanc** | Des tableaux blancs personnels, chiffrés de bout en bout, ouverts depuis l'accueil ou par **Ctrl+Maj+B**. |

À la création d'une organisation, tous ces modules sont inclus et activés ; les administrateurs désactivent ceux dont
l'organisation n'a pas besoin.

Un module désactivé disparaît de la Spacebar et de l'accueil pour tous les membres. Un module marqué **Non inclus**
n'est pas disponible pour cette organisation : seul l'administrateur de l'instance Synco peut l'y inclure.

## Comment Synco protège vos messages

Chaque appareil que vous utilisez garde vos clés de chiffrement sous un verrou : passkey, empreinte, trousseau du
système, Synco Extension ou code PIN. À la première connexion, Synco vous fait choisir ce verrou et vous remet une clé
de récupération. Voir [Activer le chiffrement et ouvrir ses messages](./chiffrement-premiere-config.md).

Le détail de ce qui est chiffré, et de ce qui ne l'est pas, est dans la partie [Sécurité](../securite/README.md).

## Par où commencer ?

1. [Connectez-vous](./compte-et-connexion.md) et [protégez vos messages](./chiffrement-premiere-config.md).
2. [Rejoignez votre organisation](./organisations.md) avec le lien d'invitation reçu.
3. [Repérez-vous dans l'interface](./interface.md) et sur l'[accueil de l'organisation](./accueil-organisation.md).
4. Complétez votre [profil](./profil-et-reglages.md) et réglez vos [notifications](./notifications.md).
5. Échangez dans les [spaces et threads](../02-communication/index.md).

## Voir aussi

- [Organisations](./organisations.md)
- [Se repérer dans l'interface](./interface.md)
- [Communication](../02-communication/index.md)
