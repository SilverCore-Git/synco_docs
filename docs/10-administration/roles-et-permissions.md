---
title: Rôles et permissions
description: Paramètres › Rôles et permissions - les rôles système et personnalisés, créer un rôle, le placer dans la hiérarchie, régler ses permissions (Accordée, Non accordée, Interdite) pour l'organisation et par défaut dans les spaces, et la liste de toutes les permissions.
order: 6
group: Personnes
audience: [admin-org]
module: admin
keywords: [rôle, rôles, permissions, droits, autorisations, accès, hiérarchie, rang, créer un rôle, supprimer un rôle, couleur, Propriétaire, Administrateur, Membre, Invité, OWNER, ADMIN, MEMBER, GUEST, interdire, refuser, accorder]
updated: 2026-12-22
---

# Rôles et permissions

Un rôle est un ensemble de permissions donné à des membres. La page **Paramètres › Rôles et permissions** crée les
rôles, fixe leur ordre et règle ce que chacun permet, dans l'organisation et par défaut dans les spaces. Réservée aux
membres ayant la permission **Rôles & permissions**.

![La page Rôles et permissions, avec quatre repères numérotés](./captures/roles-light.webp)
![La page Rôles et permissions, avec quatre repères numérotés](./captures/roles-dark.webp)

1. **La liste des rôles**, du plus haut au plus bas rang, avec leur nombre de membres.
2. **Le rôle choisi** : son nom, sa couleur et ses membres.
3. **Organisation** et **Dans les espaces** : les deux niveaux de permissions.
4. **Une permission**, avec ses trois états.

## Les rôles système

Quatre rôles existent dans toute organisation, marqués **Système**. Ils ne se suppriment pas et gardent leur place
dans la liste ; leur nom est fixe.

| Rôle | Par défaut |
|---|---|
| **Propriétaire** | Toutes les permissions ; ne se modifie pas. Le propriétaire de l'organisation l'a toujours. |
| **Administrateur** | Toutes les permissions. |
| **Membre** | **Créer des threads**, **Créer des threads privés**, **Voir**, **Lire**, **Écrire**, **Inviter dans un thread**, **Déposer des fichiers**, **Créer des tâches**. Un membre sans autre rôle a celui-ci. |
| **Invité** | **Voir** et **Lire** seulement. |

## Créer un rôle

1. Cliquez sur **Créer un rôle**, en haut de la liste.
2. Un rôle **Nouveau rôle** apparaît, choisi, le curseur dans son **Nom** : tapez le nom (32 caractères au plus).
3. Choisissez une **Couleur**, puis réglez ses permissions.
4. Cliquez sur **Enregistrer** dans la barre **Modifications non enregistrées**.

Un nouveau rôle n'a aucune permission (toutes **Non accordée**) et se place en bas des rôles personnalisés. Deux
rôles ne peuvent pas porter le même nom. Si votre rang est trop bas, le bouton indique **Votre rang ne permet pas de
créer un rôle**.

Pour donner le rôle à des membres, passez par [Membres](./membres.md#donner-ou-retirer-des-roles) ; **Voir les
membres**, dans le détail du rôle, y mène directement, filtré sur ce rôle.

## Changer l'ordre des rôles

L'ordre de la liste est la hiérarchie : un rôle plus haut a un rang supérieur. Le rang compte partout où Synco parle
de « rôles inférieurs » (tâches, gestion des membres et des rôles). Le rang d'un membre est celui de son rôle le plus
haut.

Glissez un rôle personnalisé vers le haut ou le bas (au clavier : **Alt** et les flèches). Les rôles système ne
bougent pas. Sauf pour le propriétaire, on ne déplace que les rôles situés sous le sien.

## Les trois états d'une permission

Chaque permission d'un rôle prend l'un de trois états :

- **Accordée** : le rôle donne la permission ;
- **Non accordée** : le rôle ne la donne pas, mais un autre rôle du membre peut l'accorder ;
- **Interdite** : l'emporte sur tous ses autres rôles.

Pour un membre qui a plusieurs rôles : une permission **Interdite** par un seul d'entre eux est refusée ; sinon,
elle est permise dès qu'un de ses rôles l'accorde.

> **Attention :** **Interdite** est rarement ce qu'on veut. Un membre qui a aussi un rôle plus élevé perd quand même
> la permission. Pour « ne pas donner », utilisez **Non accordée**.

## Régler les permissions d'un rôle

1. Choisissez le rôle dans la liste.
2. Choisissez le niveau :
   - **Organisation** : les permissions qui valent pour toute l'organisation (paramètres, membres, création de
     spaces…) ;
   - **Dans les espaces** : les valeurs par défaut dans tous les spaces, et à l'accueil de l'organisation (tâches
     perso comprises).
3. Pour chaque permission, choisissez **Accordée**, **Non accordée** ou **Interdite**. **Rechercher une
   permission** filtre la liste.
4. Cliquez sur **Enregistrer** dans la barre **Modifications non enregistrées**. Synco confirme par « Rôle
   enregistré. ».

Chaque space peut redéfinir les valeurs **Dans les espaces** pour ses propres rôles (voir
[Espaces et catégories](../02-communication/espaces-et-categories.md#regler-les-permissions-d-un-space)).

Certaines permissions ou certains rôles ne se modifient pas, avec la raison affichée :

- le rôle **Propriétaire** a toutes les permissions et ne se modifie pas ;
- un rôle de rang égal ou supérieur au vôtre se consulte sans se modifier ;
- une permission que vous n'avez pas vous-même ne se change pas.

## Supprimer un rôle

Choisissez le rôle, puis **Supprimer le rôle**, et confirmez. Ses membres perdent les permissions qu'il leur donnait.
Les rôles système ne se suppriment pas, ni un rôle de rang égal ou supérieur au vôtre.

## Toutes les permissions

**Niveau Organisation**

| Permission | Ce qu'elle permet |
|---|---|
| **Paramètres généraux** | Modifier le nom, le logo et les réglages de l'organisation, dont ses modules. |
| **Gérer les membres** | Inviter et exclure des membres. |
| **Rôles & permissions** | Créer et modifier les rôles, attribuer les rôles, régler les permissions de tous les spaces. |
| **Webhooks** | Configurer les webhooks de l'organisation. |
| **Stockage & quotas** | Voir le stockage de l'organisation et ses liens de partage. |
| **Synco IA** | Configurer Synco AI. |
| **Créer des spaces** | Créer de nouveaux spaces dans l'organisation. |
| **Statistiques de l'organisation** | Voir les statistiques de toute l'organisation, détail par space et par membre compris. |

**Niveau Dans les espaces**

| Groupe | Permission | Ce qu'elle permet |
|---|---|---|
| Space | **Gérer le space** | Renommer le space, changer son logo, gérer ses membres. |
| Space | **Régler les permissions** | Modifier les permissions de ce space pour les rôles inférieurs au sien. |
| Space | **Supprimer le space** | Supprimer définitivement le space. |
| Space | **Voir les statistiques** | Voir les statistiques de ce space. |
| Space | **Statistiques par membre** | Voir le détail de chaque membre dans les statistiques (sinon, chacun ne voit que ses chiffres). |
| Threads | **Créer des threads** | Créer des threads texte et vocaux. |
| Threads | **Créer des threads privés** | Créer des threads visibles seulement par leurs membres, ou rendre privé un thread. |
| Threads | **Gérer tous les threads** | Renommer, configurer et écrire dans les threads en lecture seule, même ceux des autres. |
| Threads | **Supprimer tous les threads** | Supprimer n'importe quel thread, pas seulement les siens. |
| Threads | **Gérer les catégories** | Créer, renommer et supprimer les catégories de threads. |
| Messages | **Voir** | Voir le contenu du space. |
| Messages | **Lire** | Lire les messages et ouvrir les fichiers. |
| Messages | **Écrire** | Envoyer des messages et parler dans les salons vocaux. |
| Messages | **Supprimer les messages des autres** | Modérer : supprimer n'importe quel message. |
| Messages | **Épingler des messages** | Épingler et désépingler des messages. |
| Messages | **Inviter dans un thread** | Ajouter des membres à un thread et partager des ressources. |
| Fichiers | **Déposer des fichiers** | Envoyer des fichiers et créer des dossiers (voir [Droits et accès](../04-fichiers/droits-et-acces.md)). |
| Fichiers | **Organiser les fichiers** | Renommer et déplacer les dossiers et les fichiers, même ceux des autres. |
| Fichiers | **Supprimer les fichiers des autres** | Supprimer n'importe quel fichier ou dossier. |
| Tâches | Les 9 permissions de tâches | Voir [Droits sur les tâches](../05-taches/droits-et-permissions.md). |
| Salons vocaux | **Couper le micro des autres** | Forcer la coupure du micro d'un participant. |
| Salons vocaux | **Expulser d'un salon vocal** | Déconnecter un participant d'un salon vocal. |

## Voir aussi

- [Membres](./membres.md)
- [Espaces et catégories](../02-communication/espaces-et-categories.md)
- [Configuration guidée](./configuration.md) : régler les rôles Membre et Administrateur par des questions
