---
title: Tâches
description: Le module Tâches de Synco - tableaux Kanban par space et vue Mes Tâches, tâches perso, activation par l'organisation et ce que le module ne fait pas.
order: 0
group: Utiliser
audience: [membre, admin-org]
module: todo
keywords: [tâches, todo, to-do, Kanban, tableau, gestion de projet, liste de tâches, checklist, Mes Tâches, tâche perso, Général, Personnel, module]
updated: 2026-12-21
---

# Tâches

Le module Tâches organise le travail en tableaux Kanban : chaque tâche est une carte qui passe de **À faire** à
**En cours** puis à **Terminé**. Une tâche peut avoir une échéance, des assignés, des tags, une description, des
fichiers et des sous-tâches. Le module s'active par organisation.

## Les deux tableaux de tâches

- **Tâches d'un space** : toutes les tâches du space, visibles par tous ses membres. Ouvrez le space, puis
  **Tâches** dans la barre des salons.
- **Mes Tâches** : un seul tableau qui regroupe, tous spaces confondus, les tâches qui vous sont assignées et celles
  que vous avez créées. Ouvrez-le par l'icône **Mes Tâches** de la Spacebar.

Les deux tableaux fonctionnent de la même façon. Voir [Les tableaux de tâches](./tableaux-des-taches.md).

## Les tâches perso

Une tâche perso est une tâche rattachée à aucun space. Elle n'apparaît que dans **Mes Tâches**, chez la personne
qui l'a créée et chez ses assignés, que l'on choisit parmi tous les membres de l'organisation.

L'interface ne la nomme pas partout de la même façon :

- **Général**, dans le champ **Espace** du formulaire de création et du panneau d'une tâche ;
- **Personnel**, dans le filtre par space de **Mes Tâches** ;
- **Perso**, sur les cartes du tableau et de l'accueil.

Une tâche perso ne peut pas recevoir de fichiers : les fichiers d'une tâche sont chiffrés avec la clé de son space.
Pour en joindre, rattachez d'abord la tâche à un space (voir
[Le détail d'une tâche](./detail-d-une-tache.md#deplacer-une-tache-vers-un-autre-space)).

## Activer ou désactiver le module

Le module **Tâches** s'active par organisation. Réservé aux membres ayant la permission **Paramètres généraux**.

1. Ouvrez **Paramètres › Paramètres généraux**.
2. Dans **Modules & Fonctionnalités**, cliquez sur la carte **Tâches**.
3. Enregistrez.

Si la carte est grisée avec un cadenas, la fonction n'est pas incluse dans votre organisation : seul
l'administrateur de l'instance Synco peut l'ajouter.

Quand le module est désactivé, l'icône **Mes Tâches** de la Spacebar, l'entrée **Tâches** des spaces, la carte
**Mes tâches** de l'accueil et le bouton **Nouvelle tâche** de la barre d'actions rapides disparaissent. Synco AI
ne peut plus lire ni modifier de tâche. Les tâches ne sont pas supprimées.

## Ce que le module Tâches ne fait pas

- **Les tâches ne sont pas chiffrées de bout en bout**, contrairement aux messages. Le serveur chiffre au repos le
  titre et la description ; le statut, l'échéance, les assignés et les noms des tags y sont en clair. Seuls les
  fichiers joints à une tâche sont chiffrés de bout en bout. Le détail est dans
  [Tâches, agenda et calendrier](../securite/09-taches-agenda-calendrier.md).
- Les colonnes sont fixes : **À faire**, **En cours**, **Terminé**. On ne peut ni en ajouter, ni les renommer.
- Il n'y a pas de tâche récurrente, ni de dépendance entre tâches en dehors des sous-tâches.
- Une tâche perso ne peut pas recevoir de fichiers.
- Les listes de tâches existent, mais aucun écran ne permet de les créer : seul Synco AI les crée et les modifie
  (voir [Synco AI et les tâches](./tableaux-des-taches.md#synco-ai-et-les-taches)).
- Sur mobile, on ne glisse-dépose pas les cartes : des boutons font avancer ou reculer une tâche.

## Chapitres

- [Les tableaux de tâches](./tableaux-des-taches.md) : Mes Tâches et tâches d'un space, colonnes, glisser-déposer,
  ordre, piles, retards, mobile.
- [Créer une tâche](./creer-une-tache.md) : les points d'entrée, les champs du formulaire, les limites.
- [Le détail d'une tâche](./detail-d-une-tache.md) : le panneau de tâche, modifier, fichiers, sous-tâches, déplacer
  vers un autre space.
- [Tags, filtres et recherche](./tags-filtres-et-recherche.md) : les tags de l'organisation, filtrer et chercher
  dans un tableau.
- [Archiver et supprimer](./archives.md) : archiver une tâche ou toutes les tâches terminées, restaurer, supprimer.
- [Droits sur les tâches](./droits-et-permissions.md) : qui peut créer, modifier, changer le statut ou supprimer.

## Voir aussi

- [Accueil de l'organisation](../01-prise-en-main/accueil-organisation.md) : la carte **Mes tâches**
- [Notifications](../01-prise-en-main/notifications.md) : la notification **Tâche assignée**
- [Se repérer dans l'interface](../01-prise-en-main/interface.md)
