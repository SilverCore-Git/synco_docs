---
title: Modules
description: Paramètres › Modules - activer ou désactiver les modules de l'organisation (Tâches, Fichiers, Agenda, Synco AI, Tableau blanc), ce qui se passe quand on les désactive, et les modules hors forfait.
order: 3
group: Organisation
audience: [admin-org]
module: admin
keywords: [modules, activer, désactiver, fonctionnalités, options, forfait, abonnement, ajouter un module, retirer un module, Tâches, Fichiers, Agenda, Synco AI, Tableau blanc]
updated: 2026-12-22
---

# Modules

Les modules sont les fonctions facultatives de Synco : **Tâches**, **Fichiers**, **Agenda**, **Synco AI** et
**Tableau blanc**. La messagerie, les salons vocaux et les appels, eux, sont toujours là. La page
**Paramètres › Modules** active ou désactive les modules pour toute l'organisation. Réservée aux membres ayant la
permission **Paramètres généraux**.

![La page Modules, avec trois repères numérotés](./captures/modules-light.webp)
![La page Modules, avec trois repères numérotés](./captures/modules-dark.webp)

1. **Dans le forfait** : les modules inclus dans l'organisation, chacun avec son interrupteur.
2. **Le menu d'un module** (les trois points) : sa page de réglages, ses statistiques, son parcours de
   configuration.
3. **À ajouter** : les modules qui ne sont pas dans le forfait.

## Activer ou désactiver un module

1. Ouvrez **Paramètres › Modules**.
2. Dans **Dans le forfait**, basculez l'interrupteur du module.
3. Cliquez sur **Enregistrer** dans la barre **Modifications non enregistrées**.

Le changement vaut pour tous les membres, dès l'enregistrement. Un module désactivé disparaît de l'interface et
garde ses données : le réactiver les fait revenir. Le détail de ce qui disparaît est dans le chapitre de chaque
module :

| Module | Ce qu'il apporte | Désactivé |
|---|---|---|
| **Tâches** | Tableaux de tâches des spaces | Voir [Tâches](../05-taches/index.md#activer-ou-desactiver-le-module) |
| **Fichiers** | Dossiers et fichiers chiffrés | Voir [Fichiers](../04-fichiers/index.md#activer-ou-desactiver-le-module) |
| **Agenda** | Calendriers d'équipe et invitations | L'Agenda disparaît pour tous |
| **Synco AI** | L'assistant de l'organisation | Voir [Synco AI](../03-synco-ai/index.md) |
| **Tableau blanc** | Tableaux blancs personnels chiffrés | Voir [Tableau blanc](../07-tableau-blanc/index.md#activer-ou-desactiver-le-module) |

Quand vous avez accès aux statistiques de l'organisation, chaque ligne indique aussi ce que le module contient (par
exemple « 128 tâches ouvertes », ou le nombre de fichiers et leur volume).

## Le menu d'un module

Les trois points d'un module proposent, selon vos droits :

- la page de réglages du module (**Stockage** pour Fichiers, **Réglages Synco AI** pour Synco AI) ;
- **Statistiques** : les statistiques du module (voir [Statistiques](./statistiques.md)) ;
- **Configurer…** : le parcours du module dans la [Configuration guidée](./configuration.md) ;
- **Retirer du forfait…**, réservé au propriétaire.

## Ajouter ou retirer un module du forfait

Le forfait fixe les modules disponibles pour l'organisation. Les modules qui n'y sont pas sont listés dans
**À ajouter**.

- **Ajouter** un module, ou **Retirer du forfait…** un module, est réservé au propriétaire. Les autres
  administrateurs voient la mention **Propriétaire**.
- Retirer un module supprimerait ses données (par exemple, pour Fichiers : les fichiers, les dossiers et les liens
  de partage) : la confirmation demande de taper le nom du module.

> **Attention :** l'ajout et le retrait de modules ne sont pas encore disponibles. Après confirmation, Synco affiche
> « L'ajout du module … sera bientôt disponible » ou « Le retrait du module … sera bientôt disponible », sans rien
> changer. En attendant, un module hors forfait s'ajoute en le demandant à l'administrateur de l'instance Synco.

## Voir aussi

- [Configuration guidée](./configuration.md)
- [Statistiques](./statistiques.md)
- [Présentation de Synco](../01-prise-en-main/presentation.md)
