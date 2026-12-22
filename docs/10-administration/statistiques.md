---
title: Statistiques
description: Paramètres › Statistiques - l'activité de l'organisation ou d'un space (vue d'ensemble, messages, tâches, fichiers, agenda, Synco AI, tableaux blancs), la période, le détail par membre, l'export, et qui y a accès.
order: 30
group: Statistiques
audience: [admin-org]
module: admin
keywords: [statistiques, stats, activité, usage, tableau de bord, chiffres, rapport, export, Excel, CSV, JSON, membres actifs, messages, tâches, fichiers, agenda, réunions, Synco AI, tableaux blancs]
updated: 2026-12-22
---

# Statistiques

Les pages **Paramètres › Statistiques** mesurent l'activité de l'organisation, ou d'un seul space : messages, tâches,
fichiers, réunions, usage de Synco AI et tableaux blancs. Elles servent à voir ce qui est utilisé, par qui et quand.

![La vue d'ensemble des statistiques, avec trois repères numérotés](./captures/statistiques-light.webp)
![La vue d'ensemble des statistiques, avec trois repères numérotés](./captures/statistiques-dark.webp)

1. **La période** : 7 jours, 30 jours, 90 jours ou 12 mois.
2. **La portée** : toute l'organisation ou un space, et le filtre par membre.
3. **Exporter** les chiffres.

## Qui voit les statistiques ?

| Permission | Ce qu'elle ouvre |
|---|---|
| **Statistiques de l'organisation** | Les statistiques de toute l'organisation et de chaque space, détail par membre compris. |
| **Voir les statistiques** (dans un space) | Les statistiques de ce space seulement. |
| **Statistiques par membre** (dans un space) | Le détail de chaque membre. Sans elle, chacun ne voit que ses propres chiffres. |

Les statistiques ne comptent pas les messages privés, et ne donnent rien par personne pour Synco AI et les tableaux
blancs.

## Les pages

| Page | Ce qu'elle montre |
|---|---|
| **Vue d'ensemble** | Les membres actifs par période (actif : au moins un message, une tâche, un fichier, un événement ou une conversation avec Synco AI sur la tranche), les spaces les plus actifs, et un résumé par module comparé à la période précédente. |
| **Messages** | Les messages par période, quand on écrit (jour et heure), les salons les plus actifs, qui écrit le plus. Les messages des webhooks sont comptés à part. |
| **Tâches** | Les tâches créées et terminées, les tâches ouvertes, les retards, les tâches terminées par membre, par space et par liste. |
| **Fichiers** | Les fichiers ajoutés, les types, les spaces et dossiers les plus lourds, les plus gros fichiers, l'origine des fichiers, le détail par membre. |
| **Agenda** | Les heures de réunion, les réponses aux invitations, les événements à venir sans réponse, quand se tiennent les réunions, les organisateurs. |
| **Synco AI** | Les requêtes par mois, par fournisseur, les conversations ouvertes, les actions proposées par l'agent. |
| **Tableaux blancs** | Les tableaux modifiés par période et leur dernière modification. |

Une page de module n'apparaît que si le module est activé.

Quelques règles de comptage, rappelées sur les pages :

- **Agenda** : seuls les événements créés dans Synco comptent ; un événement récurrent compte une fois ; les
  calendriers importés ne sont pas comptés.
- **Synco AI** : rien par personne, les conversations restent privées ; requêtes et jetons comptés par mois.
- **Tableaux blancs** : ils sont chiffrés ; seuls leur nombre, leurs dates et leur taille sont comptés.

## Choisir la période, la portée et les membres

- **Période** : **7 j**, **30 j**, **90 j** ou **12 mois**.
- **Portée** : **Toute l'organisation**, ou un space parmi ceux auxquels vous avez accès.
- Membres : **Tous les membres**, **Moi**, ou un membre précis, si vous avez le détail par membre.

Sur une période très chargée, les chiffres portent sur les 300 000 premières lignes, et la page le signale.

## Exporter

**Exporter** télécharge les tableaux affichés :

- **Excel (.xlsx)** : une feuille par tableau ;
- **CSV (.zip)** : un fichier par tableau ;
- **JSON** : les données brutes.

## Voir aussi

- [Rôles et permissions](./roles-et-permissions.md)
- [Stockage](./stockage.md)
- [Modules](./modules.md)
