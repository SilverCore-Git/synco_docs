---
title: Administrer l'organisation
description: La section des administrateurs - qui administre une organisation, ouvrir les paramètres, s'y retrouver (groupes, recherche, enregistrement), et la liste de toutes les pages de paramètres.
order: 0
group: Organisation
audience: [admin-org]
module: admin
keywords: [administration, administrateur, admin, paramètres, paramètres de l'organisation, réglages, configurer, gérer l'organisation, propriétaire, owner, permissions d'organisation]
updated: 2026-12-22
---

# Administrer l'organisation

Cette section s'adresse aux personnes qui gèrent une organisation : son profil, ses modules, ses membres, ses rôles,
Synco AI, le stockage, les webhooks et les statistiques. Tout se fait dans les **Paramètres** de l'organisation,
page par page.

## Qui administre une organisation ?

- **Le propriétaire**, la personne qui a créé l'organisation : il a tous les droits, et lui seul peut la supprimer.
- **Les membres dont un rôle donne une permission d'organisation** : par défaut, le rôle **Administrateur** les a
  toutes. On peut aussi n'en donner qu'une partie, par exemple confier les invitations sans les rôles.

| Permission d'organisation | Pages ouvertes |
|---|---|
| **Paramètres généraux** | Profil, Modules |
| **Gérer les membres** | Membres, Invitations |
| **Rôles & permissions** | Rôles et permissions |
| **Synco IA** | Les pages Synco AI |
| **Stockage & quotas** | Stockage, Liens de partage |
| **Webhooks** | Webhooks |
| **Statistiques de l'organisation** | Statistiques (ou **Voir les statistiques** dans un space, pour ce space) |

La **Configuration** guidée s'ouvre dès qu'on a l'une des permissions **Paramètres généraux**, **Gérer les
membres**, **Rôles & permissions**, **Stockage & quotas** ou **Synco IA**. Voir
[Rôles et permissions](./roles-et-permissions.md) pour la liste complète.

## Ouvrir les paramètres

Dans la Spacebar, cliquez sur **Paramètres** (l'icône d'engrenage). Elle n'apparaît qu'aux membres qui ont au moins
une page de paramètres ouverte.

La barre des salons devient alors la navigation des paramètres, rangée par groupes : **Organisation**,
**Personnes**, **Synco AI**, **Fichiers**, **Intégrations** et **Statistiques**. Seules les pages que vos
permissions ouvrent s'affichent, et une page de module n'apparaît que si le module est activé.

## Trouver un réglage

En haut de la navigation, **Rechercher un réglage...** cherche dans tous les paramètres, y compris par des mots
proches (« inviter », « quota », « IA »). Cliquez sur un résultat : la page s'ouvre sur le réglage.

## Enregistrer ses modifications

Sur la plupart des pages, une modification ne s'applique pas tout de suite : la barre **Modifications non
enregistrées** apparaît en bas de l'écran, avec **Annuler** et **Enregistrer**. Tant qu'elle est là, Synco empêche
de quitter la page et rappelle « Enregistrez ou annulez avant de quitter ».

Quelques actions s'appliquent aussitôt, après confirmation quand elles sont lourdes : exclure un membre, changer ses
rôles, envoyer une invitation, révoquer un lien.

## Les pages des paramètres

| Groupe | Page | Ce qu'on y fait |
|---|---|---|
| Organisation | [Configuration](./configuration.md) | Tout régler en répondant à des questions |
| Organisation | [Profil](./profil.md) | Nom, logo, chiffres, suppression de l'organisation |
| Organisation | [Modules](./modules.md) | Activer ou désactiver Tâches, Fichiers, Agenda, Synco AI, Tableau blanc |
| Personnes | [Membres](./membres.md) | Liste des membres, rôles, exclusion, places |
| Personnes | [Invitations](./invitations.md) | Invitations par e-mail, liens d'invitation |
| Personnes | [Rôles et permissions](./roles-et-permissions.md) | Rôles, hiérarchie, permissions |
| Synco AI | Fournisseurs, Recherche web, Fournisseurs privés, Runtime, Sécurité | Voir [Administrer Synco AI](../03-synco-ai/administration.md) et [Fournisseurs et modèles](../03-synco-ai/fournisseurs-et-modeles.md) |
| Fichiers | [Stockage](./stockage.md) | Place utilisée, fichiers de l'organisation |
| Fichiers | [Liens de partage](./liens-de-partage.md) | Liens de téléchargement de l'organisation |
| Intégrations | [Webhooks](./webhooks.md) | Faire poster des outils externes dans un salon |
| Statistiques | [Statistiques](./statistiques.md) | Activité de l'organisation ou d'un space |

## Voir aussi

- [Organisations](../01-prise-en-main/organisations.md) : créer une organisation
- [Espaces et catégories](../02-communication/espaces-et-categories.md) : les paramètres d'un space
