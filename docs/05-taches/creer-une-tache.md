---
title: Créer une tâche
description: Créer une tâche ou une sous-tâche depuis un tableau, la barre d'actions rapides, l'accueil ou Synco AI - les champs du formulaire, le choix du space, les fichiers et les limites.
order: 2
group: Utiliser
audience: [membre]
module: todo
keywords: [nouvelle tâche, créer une tâche, ajouter une tâche, sous-tâche, brouillon, formulaire, titre, échéance, date limite, heure, assigner, assignés, attribuer, space, Général, tags, description, pièce jointe, fichier, Ctrl+V, Maj]
updated: 2026-12-21
---

# Créer une tâche

Une tâche se crée dans un formulaire qui s'ouvre en bas à droite de l'écran, par-dessus la page en cours. Il faut la
permission **Créer des tâches** dans le space visé (voir [Droits sur les tâches](./droits-et-permissions.md)).
Disponible quand le module **Tâches** est activé.

## Ouvrir le formulaire de création

- dans **Mes Tâches**, le bouton **Nouvelle Tâche** ;
- dans le tableau d'un space, le bouton **Créer une tâche** : la tâche est créée dans ce space ;
- le bouton **Nouvelle tâche** des actions rapides de l'accueil (voir
  [Accueil de l'organisation](../01-prise-en-main/accueil-organisation.md)) ;
- la barre d'actions rapides : maintenez la touche **Maj** seule un court instant, puis cliquez sur
  **Nouvelle tâche** ;
- en demandant à Synco AI, si le module Synco AI est activé.

Le formulaire est un brouillon : vous pouvez le réduire, changer de page et y revenir sans rien perdre. Plusieurs
brouillons peuvent être ouverts en même temps (voir
[Le détail d'une tâche](./detail-d-une-tache.md#le-panneau-de-tache)).

## Remplir le formulaire

![Le formulaire de création d'une tâche, avec cinq repères numérotés](./captures/creer-une-tache-light.webp)
![Le formulaire de création d'une tâche, avec cinq repères numérotés](./captures/creer-une-tache-dark.webp)

1. **Le titre**, seul champ obligatoire : « Qu'y a-t-il à faire ? ». Entrée crée la tâche.
2. **Le statut de départ** : **À faire** (par défaut), **En cours** ou **Terminé**.
3. **Les réglages** de la tâche, chacun dépliable :
   - **Échéance** : une date et, si vous le voulez, une heure ;
   - **Assignés** : vous l'êtes par défaut ; cherchez et cochez d'autres membres ;
   - **Espace** : le space de la tâche, ou **Général** pour une tâche perso ;
   - **Tags** : choisissez des tags existants, ou créez-en un avec **Nouveau tag**.
4. **La description**, en Markdown. Mentionnez un membre avec **@**. Ctrl+Entrée (Cmd+Entrée sur macOS) crée la
   tâche.
5. **Créer la tâche** enregistre la tâche ; **Annuler** abandonne le brouillon.

> **Attention :** une échéance sans heure est fixée à 0 h 00 ce jour-là. La tâche passe donc **En retard** dès le
> début de la journée choisie. Précisez une heure si la tâche peut être rendue dans la journée.

## Choisir le space d'une tâche

Le champ **Espace** apparaît quand vous créez une tâche depuis **Mes Tâches**, l'accueil ou la barre d'actions
rapides ; il vaut alors **Général** par défaut. Depuis le tableau d'un space, la tâche est créée dans ce space, et
une sous-tâche reste dans le space de sa parente.

Il propose **Général**, c'est-à-dire une tâche perso sans space, puis les spaces dont vous êtes membre. Les
assignés possibles dépendent de ce choix :

- dans un space, seulement ses membres ;
- en **Général**, tous les membres de l'organisation.

Changer de space retire les assignés qui ne sont pas membres du nouveau space.

## Joindre des fichiers à la création

Collez un fichier dans la description (Ctrl+V), glissez-le sur le formulaire, ou cliquez sur **Ajouter** dans la
section **Fichiers**. Les fichiers sont envoyés juste après la création de la tâche, chiffrés avec la clé du space.

Une tâche **Général** ne peut pas recevoir de fichiers : la section **Fichiers** l'indique (« Rattachez la tâche à
un espace pour y joindre des fichiers : ils sont chiffrés avec sa clé. »). Si l'envoi échoue, la tâche est quand
même créée et Synco affiche « Tâche créée, mais l'ajout des fichiers a échoué. ».

## Créer une sous-tâche

Une sous-tâche est une tâche rattachée à une autre. Elle apparaît dans le panneau de sa tâche parente, et aussi
comme une carte du tableau qui porte le titre de sa parente.

- Depuis le tableau : clic droit sur une carte, puis **Ajouter une sous-tâche**. Le formulaire complet s'ouvre.
- Depuis le panneau d'une tâche : tapez un titre dans le champ **Ajouter une sous-tâche**, puis Entrée. La
  sous-tâche est créée au statut **À faire**, sans assigné ni échéance.

Une sous-tâche reste toujours dans le space de sa tâche parente. Créer une sous-tâche sur la tâche de quelqu'un
d'autre demande une permission propre (voir [Droits sur les tâches](./droits-et-permissions.md)).

## Limites

| Élément | Limite |
|---|---|
| Titre | 200 caractères |
| Description | 5 000 caractères |
| Assignés par tâche | 200 |
| Tags par tâche | 20 |
| Nom d'un tag | 40 caractères |

## Qui est prévenu à la création ?

Chaque assigné reçoit la notification **Tâche assignée**, sauf vous si vous vous êtes assigné vous-même. Les
membres du space voient la tâche apparaître dans le tableau du space, sans notification. Voir
[Notifications](../01-prise-en-main/notifications.md).

## Voir aussi

- [Les tableaux de tâches](./tableaux-des-taches.md)
- [Le détail d'une tâche](./detail-d-une-tache.md)
- [Tags, filtres et recherche](./tags-filtres-et-recherche.md)
