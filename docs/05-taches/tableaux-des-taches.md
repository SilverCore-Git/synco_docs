---
title: Les tableaux de tâches
description: Le tableau Mes Tâches et le tableau des tâches d'un space - colonnes, changer le statut par glisser-déposer, ordre des cartes, piles, retards, assigner en déposant, version mobile et Synco AI.
order: 1
group: Utiliser
audience: [membre]
module: todo
keywords: [Kanban, tableau, colonnes, À faire, En cours, Terminé, statut, glisser-déposer, drag and drop, déplacer une carte, ordre, trier, pile, empiler, stack, regrouper, retard, en retard, échéance, deadline, jauge, progression, assigner, mobile, Mes Tâches, Perso]
updated: 2026-12-21
---

# Les tableaux de tâches

Synco affiche les tâches sous forme de tableau Kanban à trois colonnes. Il existe deux tableaux : celui d'un space,
partagé par ses membres, et **Mes Tâches**, qui regroupe vos tâches de toute l'organisation. Disponible quand le
module **Tâches** est activé (voir [Tâches](./index.md)).

## Ouvrir le tableau d'un space ou Mes Tâches

- **Tâches d'un space** : ouvrez le space, puis cliquez sur **Tâches** dans la barre des salons. Le tableau montre
  toutes les tâches non archivées du space. Seuls les membres du space y ont accès.
- **Mes Tâches** : cliquez sur l'icône **Mes Tâches** de la Spacebar. Le tableau montre les tâches non archivées
  qui vous sont assignées ou que vous avez créées, dans tous vos spaces, plus vos tâches perso. Chaque carte
  indique en haut à droite son space, ou **Perso** pour une tâche sans space.

![Le tableau Mes Tâches, avec cinq repères numérotés](./captures/mes-taches-light.webp)
![Le tableau Mes Tâches, avec cinq repères numérotés](./captures/mes-taches-dark.webp)

Repères du tableau **Mes Tâches** :

1. **Nouvelle Tâche** ouvre le formulaire de création (voir [Créer une tâche](./creer-une-tache.md)).
2. **Tous mes espaces** filtre le tableau sur un space, ou sur **Personnel** pour les tâches perso.
3. Une tâche en retard : bordure rouge et étiquette **En retard de 2j**.
4. Une pile de deux tâches, qui changent de colonne ensemble.
5. **Tâches archivées** ouvre les archives. Le bouton n'apparaît que s'il existe des tâches archivées, ou pendant
   que vous glissez une carte.

Un point sur l'icône **Mes Tâches** ou sur l'entrée **Tâches** d'un space signale une notification de tâche non lue,
par exemple une tâche qui vient de vous être assignée (voir [Notifications](../01-prise-en-main/notifications.md)).

## Les colonnes et le statut d'une tâche

Les trois colonnes sont les trois statuts d'une tâche : **À faire**, **En cours** et **Terminé**. Elles sont fixes :
on ne peut ni en ajouter ni les renommer. Le nombre de cartes s'affiche en haut de chaque colonne.

Pour changer le statut d'une tâche sur ordinateur, glissez sa carte dans une autre colonne. Vous pouvez aussi le
changer dans le panneau de la tâche (voir [Le détail d'une tâche](./detail-d-une-tache.md)).

La jauge en haut du tableau montre la part des tâches affichées dans chaque statut. Elle suit les filtres et la
recherche en cours.

## Ce qu'affiche une carte

- le titre, et le titre de la tâche parente s'il s'agit d'une sous-tâche ;
- jusqu'à trois tags, puis **+N** ;
- jusqu'à trois assignés, puis **+N** ;
- le nombre de fichiers joints et l'avancement des sous-tâches (par exemple **2/5**) ;
- l'échéance, si la tâche n'est pas terminée : une barre qui passe du vert à l'orange (60 % du délai écoulé depuis
  la création), puis au rouge (85 %), avec le temps restant (**3j restants**, **5h restantes**) ;
- **Terminée** pour une tâche de la colonne **Terminé**.

Une tâche dont l'échéance est dépassée et qui n'est pas terminée a une bordure rouge et l'étiquette
**En retard**, **En retard de 5h** ou **En retard de 3j**.

Cliquez sur une carte pour ouvrir son panneau. Ctrl+clic (Cmd+clic sur macOS) l'ouvre à côté des panneaux déjà
ouverts.

## Réordonner les cartes d'une colonne

Glissez une carte vers le bord haut ou le bord bas d'une autre carte : un trait indique où elle s'insère. Déposée
sur le fond d'une colonne, elle se place à la fin.

L'ordre des cartes est personnel : il est enregistré pour votre compte, dans l'organisation, et vaut sur tous vos
appareils. Les autres membres gardent leur propre ordre. Une tâche que vous n'avez jamais placée s'affiche en
dessous des tâches placées, de la plus récente à la plus ancienne.

## Regrouper des tâches en pile

Une pile rassemble plusieurs tâches dans un même cadre, intitulé **Pile · N tâches**. Les tâches d'une pile ont
toujours le même statut et changent de colonne ensemble.

- **Créer une pile** : glissez une carte sur le milieu d'une autre carte (un contour apparaît), puis relâchez. La
  carte déposée prend le statut de la carte visée.
- **Ajouter une tâche à une pile** : glissez-la sur le milieu d'une carte de la pile.
- **Déplacer toute la pile** : glissez l'en-tête **Pile · N tâches**.
- **Sortir une tâche de la pile** : glissez sa carte hors de la pile, ou faites un clic droit sur la carte puis
  **Retirer de la pile**.

Contrairement à l'ordre des cartes, les piles sont communes : tout le monde voit la même pile. Une pile dont il ne
reste qu'une tâche redevient une carte ordinaire.

## Le menu d'une carte

Un clic droit sur une carte, sur ordinateur, ouvre son menu :

- **Retirer de la pile**, si la carte est dans une pile ;
- **Modifier la tâche** : ouvre son panneau, le titre prêt à être modifié ;
- **Ajouter une sous-tâche** : ouvre le formulaire de création d'une sous-tâche (voir
  [Créer une tâche](./creer-une-tache.md)) ;
- **Archiver** (voir [Archiver et supprimer](./archives.md)) ;
- **Demander à Synco AI**, si le module Synco AI est activé ;
- **Supprimer**, après confirmation.

## Glisser une carte vers la corbeille, les archives ou un membre

Pendant que vous glissez une carte, d'autres cibles apparaissent :

- **la corbeille**, en bas à droite : la tâche déposée est supprimée ;
- **le bouton Tâches archivées** : la tâche est archivée ;
- **dans le tableau d'un space seulement, les membres du space** : la barre de filtre affiche leurs avatars, et la
  tâche déposée sur un avatar lui est assignée, en plus des assignés déjà présents.

Glisser l'en-tête d'une pile applique l'action à toutes ses tâches.

> **Attention :** la corbeille ne demande pas de confirmation. La tâche, ses sous-tâches et ses fichiers joints
> sont supprimés définitivement. Pour la mettre de côté sans la perdre, archivez-la.

## Utiliser un tableau sur mobile

Sur un petit écran, le tableau affiche une colonne à la fois, choisie par les onglets **À faire**, **En cours** et
**Terminé**. On ne glisse-dépose pas les cartes : sous chaque carte, un bouton fait passer la tâche au statut
suivant, et un autre la fait revenir au précédent. Le clic droit, les piles et l'assignation par glisser ne sont
pas disponibles ; les piles existantes s'affichent quand même.

## Synco AI et les tâches

Avec le module Synco AI, l'assistant lit et modifie les tâches auxquelles vous avez accès, avec vos droits : créer,
modifier, terminer ou supprimer une tâche, joindre ou retirer un fichier, gérer les tags, réordonner vos tâches,
lire les tâches archivées. Il ne sait pas archiver une tâche. Il est aussi le seul à créer des
**listes de tâches**, des regroupements nommés de tâches qu'aucun écran de Synco ne permet de créer ; les tâches
d'une liste s'affichent dans les tableaux comme les autres. Voir
[Conversations](../03-synco-ai/conversations.md) et [Le dock Synco AI](../03-synco-ai/dock-agent.md).

## Les tâches dans le reste de Synco

- La carte **Mes tâches** de l'accueil montre vos tâches non terminées, les plus urgentes d'abord (voir
  [Accueil de l'organisation](../01-prise-en-main/accueil-organisation.md)).
- L'Agenda affiche, le jour de leur échéance, celles de vos tâches qui ont une échéance et ne sont ni terminées
  ni archivées.
- Une tâche citée dans un message ou une description s'ouvre d'un clic sur la référence.

## Voir aussi

- [Créer une tâche](./creer-une-tache.md)
- [Tags, filtres et recherche](./tags-filtres-et-recherche.md)
- [Archiver et supprimer](./archives.md)
- [Droits sur les tâches](./droits-et-permissions.md)
