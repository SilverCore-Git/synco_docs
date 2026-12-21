---
title: Archiver et supprimer
description: Archiver une tâche ou toutes les tâches terminées, retrouver les tâches archivées par personne, les restaurer, et supprimer une tâche définitivement.
order: 5
group: Utiliser
audience: [membre]
module: todo
keywords: [archiver, archive, archives, tâches archivées, ranger, terminées, restaurer, désarchiver, supprimer, supprimer définitivement, corbeille, effacer, Par personne, Sans assigné]
updated: 2026-12-21
---

# Archiver et supprimer

Archiver une tâche la retire du tableau sans la perdre : elle reste consultable dans les archives et peut revenir
au tableau. Supprimer une tâche l'efface définitivement. Disponible quand le module **Tâches** est activé.

## Archiver une tâche

- Clic droit sur la carte, puis **Archiver**.
- Dans le panneau de la tâche, **Plus d'actions** (les trois points), puis **Archiver la tâche**.
- En glissant la carte sur le bouton **Tâches archivées**, au-dessus du tableau.

La tâche quitte le tableau, la jauge de progression et l'Agenda. Elle garde son statut : on peut archiver une tâche
non terminée. Archiver une tâche est permis à son créateur, à ses assignés, et aux membres qui peuvent changer son
statut (voir [Droits sur les tâches](./droits-et-permissions.md)).

## Archiver toutes les tâches terminées

En haut de la colonne **Terminé**, le bouton **Archiver toutes les tâches terminées** archive d'un coup les tâches
de la colonne, après confirmation.

Seules les tâches **affichées** sont archivées : si un filtre ou une recherche est actif, les tâches terminées
masquées restent dans la colonne.

## Retrouver les tâches archivées

Cliquez sur **Tâches archivées**, au-dessus du tableau. Le bouton n'apparaît que s'il existe au moins une tâche
archivée.

- Depuis **Mes Tâches**, la page **Mes tâches archivées** liste les tâches archivées qui vous sont assignées et
  vos tâches perso archivées. Une tâche de space que vous avez créée sans en être assigné n'y figure pas : cherchez
  dans les archives de son space.
- Depuis le tableau d'un space, la page **Tâches archivées** liste toutes les tâches archivées du space.

![Les tâches archivées d'un space, avec trois repères numérotés](./captures/archives-light.webp)
![Les tâches archivées d'un space, avec trois repères numérotés](./captures/archives-dark.webp)

1. **Par personne** : **Tout le monde**, vous, puis chaque assigné, du plus au moins de tâches archivées, et
   **Sans assigné** en dernier. Choisir une personne n'affiche que ses tâches archivées.
2. **La recherche et le filtre Tags** : le filtre ne propose que les tags présents dans les archives, avec leur
   nombre (voir [Tags, filtres et recherche](./tags-filtres-et-recherche.md#chercher-une-tache)).
3. **Une tâche archivée** : depuis quand elle l'est, et si elle était **Terminée** ou **Non terminée**.

Sous **Tout le monde**, les tâches sont regroupées par personne, les plus récemment archivées d'abord. Une tâche à
deux assignés apparaît chez les deux. Chaque personne montre ses 8 dernières archives ; le bouton
**N tâches de plus** affiche les autres.

## Restaurer une tâche archivée

La tâche revient au tableau, dans la colonne de son statut.

- Sur une carte, cliquez sur **Restaurer dans le tableau**.
- Pour une personne, **Tout restaurer** restaure toutes ses tâches archivées.
- Pour un choix de tâches, cochez **Sélectionner** sur chaque carte, ou sur le groupe d'une personne. La barre du
  bas propose **Tout sélectionner**, **Restaurer** et **Supprimer**.
- Depuis le panneau d'une tâche archivée : **Plus d'actions › Restaurer la tâche**.

Après une restauration depuis les archives, la barre du bas propose **Annuler** pendant 6 secondes.

## Supprimer une tâche

La suppression est définitive : il n'y a ni corbeille ni annulation. Elle efface aussi les sous-tâches de la tâche
et ses pièces jointes, avec leur dossier dans les fichiers du space. Les fichiers seulement liés à la tâche restent
dans le space.

- Clic droit sur la carte, puis **Supprimer**, et confirmez.
- Dans le panneau de la tâche, **Plus d'actions › Supprimer la tâche**, et confirmez.
- Dans les archives, **Supprimer** sur une carte, ou sur une sélection de tâches, puis **Supprimer définitivement**.
- En glissant la carte sur la corbeille qui apparaît en bas à droite.

> **Attention :** la corbeille supprime la tâche dès que vous la relâchez, sans demander de confirmation.

Supprimer une tâche est permis à son créateur, à ses assignés, et aux membres ayant la permission de supprimer les
tâches des autres (voir [Droits sur les tâches](./droits-et-permissions.md)).

## Que deviennent les tâches d'un space supprimé ?

Elles sont supprimées avec le space, archivées ou non.

## Voir aussi

- [Les tableaux de tâches](./tableaux-des-taches.md)
- [Tags, filtres et recherche](./tags-filtres-et-recherche.md)
- [Le détail d'une tâche](./detail-d-une-tache.md)
