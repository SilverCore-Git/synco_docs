---
title: Droits et accès
description: Qui voit, dépose, modifie, renomme, déplace ou supprime des fichiers - les permissions Fichiers des rôles et leurs valeurs par défaut, les droits du propriétaire, et Gérer les accès d'un fichier ou d'un dossier (Aucun, Voir, Modifier).
order: 7
group: Administrer
audience: [admin-org, membre]
module: files
keywords: [droits, permissions, accès, gérer les accès, qui peut voir, cacher un fichier, dossier privé, restreindre, lecture seule, Aucun, Voir, Modifier, déposer des fichiers, organiser les fichiers, supprimer les fichiers des autres, propriétaire, permissions spécifiques]
updated: 2026-12-21
---

# Droits et accès

Les droits sur un fichier viennent de trois sources : être son propriétaire, les permissions de vos rôles dans le
space, et les accès réglés sur le fichier ou ses dossiers parents. Dans tous les cas, il faut être membre du space.

## Les permissions des rôles

Elles se règlent sur le rôle dans **Paramètres › Rôles & Permissions**, et se redéfinissent par space dans l'onglet
**Permissions** des paramètres du space (voir
[Espaces et catégories](../02-communication/espaces-et-categories.md#regler-les-permissions-d-un-space)).

| Permission | Ce qu'elle permet sur les fichiers |
|---|---|
| **Voir** | Voir le contenu du space, dont la liste des fichiers. |
| **Lire** | Ouvrir et télécharger les fichiers. |
| **Écrire** | Avec **Déposer des fichiers**, modifier le contenu des fichiers des autres. |
| **Déposer des fichiers** | Envoyer des fichiers et créer des dossiers. |
| **Organiser les fichiers** | Renommer les dossiers et déplacer les fichiers et dossiers des autres. |
| **Supprimer les fichiers des autres** | Supprimer n'importe quel fichier, et supprimer des dossiers. |

| Rôle | Valeurs par défaut |
|---|---|
| **OWNER**, **ADMIN** | Toutes |
| **MEMBER** | **Voir**, **Lire**, **Écrire**, **Déposer des fichiers** |
| **GUEST** | **Voir**, **Lire** : un invité consulte mais ne dépose rien |

## Ce que peut le propriétaire d'un fichier

Le propriétaire est la personne qui a déposé ou créé le fichier. Sans autre permission, il peut l'ouvrir, le
modifier, le renommer, le déplacer, le supprimer, régler ses accès et le partager par lien.

Quelques actions restent réservées :

- **Renommer un fichier** : son propriétaire seulement, quelles que soient les permissions.
- **Supprimer un dossier** : la permission **Supprimer les fichiers des autres** dans le space, même pour un
  dossier que l'on a créé.
- **Partager par lien** le fichier d'un autre : il faut un rôle au-dessus de celui du propriétaire (voir
  [Partager un fichier](./partager-un-fichier.md#qui-peut-creer-un-lien-et-sur-quoi)).

## Régler l'accès à un fichier ou un dossier

**Gérer les accès** donne à un membre du space un accès différent de celui de ses rôles, sur un seul fichier ou un
dossier et tout son contenu. Un fichier ou un dossier réglé ainsi porte l'icône **Permissions spécifiques**.

1. Clic droit sur le fichier ou le dossier, puis **Gérer les accès**. Dans l'interface, cette entrée n'apparaît
   qu'au propriétaire de l'élément.
2. Pour chaque membre du space, choisissez :
   - **Aucun** : il ne voit pas le fichier (ou le dossier ni son contenu) ;
   - **Voir** : il peut l'ouvrir et le télécharger ;
   - **Modifier** : il peut aussi le modifier, et déposer des fichiers dans le dossier.
3. Cliquez sur **Enregistrer**.

Une ligne non réglée affiche l'accès qu'elle tient de ses rôles, du space et des dossiers parents, par exemple
« Par défaut · voir ». Une ligne réglée affiche « Réglé ici », avec un bouton pour revenir à l'accès par défaut
(« par défaut (voir) »).

![La fenêtre Gérer les accès d'un dossier, avec trois repères numérotés](./captures/gerer-les-acces-light.webp)
![La fenêtre Gérer les accès d'un dossier, avec trois repères numérotés](./captures/gerer-les-acces-dark.webp)

1. **La légende** des trois niveaux d'accès.
2. **Un membre à l'accès par défaut** : ici, il peut voir le dossier.
3. **Une ligne verrouillée** : le propriétaire de l'élément, le propriétaire de l'organisation, et les membres dont
   le rôle est égal ou supérieur au vôtre ne se règlent pas.

Un réglage posé sur un dossier vaut pour tout ce qu'il contient, sauf réglage plus précis plus bas. Mettre **Aucun**
sur un dossier le cache, lui et son contenu, au membre concerné.

Le serveur accepte aussi ces réglages venant du propriétaire de l'organisation, et des membres ayant **Rôles &
Permissions** ou **Régler les permissions** dans le space ; l'interface ne leur propose pas encore l'entrée
**Gérer les accès** sur les éléments des autres.

## Les pièces jointes

Les pièces jointes rangées dans les fichiers du space suivent leur conteneur :

- **pièce jointe d'un salon** : il faut avoir accès au salon. La supprimer, quand on n'en est pas l'auteur, demande
  **Supprimer les messages des autres**. Seul son auteur peut en modifier le contenu ;
- **pièce jointe d'une tâche** : il faut être membre du space de la tâche ;
- **pièce jointe d'un message privé** : seulement l'expéditeur et le destinataire.

## Voir aussi

- [Parcourir et organiser](./parcourir-et-organiser.md)
- [Stockage et liens de l'organisation](./stockage-et-liens.md)
- [Espaces et catégories](../02-communication/espaces-et-categories.md)
