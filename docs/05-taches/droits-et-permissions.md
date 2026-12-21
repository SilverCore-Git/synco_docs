---
title: Droits sur les tâches
description: Qui voit, crée, modifie, change le statut, ajoute des sous-tâches ou supprime une tâche - les droits du créateur et des assignés, les neuf permissions Tâches des rôles, leurs valeurs par défaut et leur réglage par space.
order: 6
group: Administrer
audience: [admin-org, membre]
module: todo
keywords: [droits, permissions, rôles, qui peut, accès, autorisation, refusé, créer des tâches, modifier toutes les tâches, rôles inférieurs, propriétaire, admin, membre, invité, sous-tâches, supprimer, statut, Hériter, Autoriser, Refuser]
updated: 2026-12-21
---

# Droits sur les tâches

Les droits sur une tâche dépendent de votre lien avec elle (créateur, assigné) et des permissions de vos rôles.
Ce chapitre s'adresse surtout aux administrateurs qui règlent les rôles, mais il répond aussi à la question « pourquoi
je ne peux pas modifier cette tâche ? ».

## Qui voit une tâche ?

- **Une tâche de space** est visible par tous les membres du space, dans le tableau du space. Le propriétaire de
  l'organisation voit les tâches de tous les spaces.
- **Une tâche perso** n'apparaît que dans **Mes Tâches**, chez la personne qui l'a créée et chez ses assignés.

Une tâche perso n'est pas pour autant secrète : comme toutes les tâches, elle n'est pas chiffrée de bout en bout
(voir [Tâches](./index.md#ce-que-le-module-taches-ne-fait-pas)).

## Le créateur et les assignés ont tous les droits sur la tâche

La personne qui a créé une tâche **et chacun de ses assignés** peuvent la modifier, changer son statut, l'archiver,
lui ajouter des sous-tâches et la supprimer, quelles que soient leurs permissions. Assigner quelqu'un à une tâche
lui donne donc aussi le droit de la supprimer.

Le propriétaire de l'organisation a tous les droits sur toutes les tâches.

## Les permissions Tâches des rôles

Pour agir sur les tâches des autres, il faut une permission du groupe **Tâches**, réglée sur le rôle dans
**Paramètres › Rôles & Permissions**.

| Permission | Ce qu'elle permet |
|---|---|
| **Créer des tâches** | Créer une tâche dans le space. Chacun peut toujours modifier les siennes. |
| **Modifier toutes les tâches** | Modifier le titre, la description, l'échéance, les assignés et les tags de n'importe quelle tâche. |
| **Changer le statut de toutes les tâches** | Changer le statut, archiver, restaurer et empiler n'importe quelle tâche. |
| **Sous-tâches sur toutes les tâches** | Ajouter des sous-tâches à n'importe quelle tâche. |
| **Supprimer toutes les tâches** | Supprimer n'importe quelle tâche. |
| **Modifier les tâches des rôles inférieurs** | Comme **Modifier toutes les tâches**, limité aux tâches créées par un rôle inférieur au sien. |
| **Statut des tâches des rôles inférieurs** | Comme **Changer le statut de toutes les tâches**, limité de même. |
| **Sous-tâches des rôles inférieurs** | Comme **Sous-tâches sur toutes les tâches**, limité de même. |
| **Supprimer les tâches des rôles inférieurs** | Comme **Supprimer toutes les tâches**, limité de même. |

Ajouter une sous-tâche à sa propre tâche, ou à une tâche dont on est assigné, ne demande aucune permission.

## Que veut dire « rôle inférieur » ?

L'ordre des rôles est celui de la liste **Paramètres › Rôles & Permissions**, que l'on change en glissant les
rôles. Le rang d'une personne est celui de son rôle le plus haut ; sans rôle, elle a le rang du rôle **MEMBER**.

Une tâche est « d'un rôle inférieur » quand le rang de son créateur est strictement plus bas que le vôtre. À rang
égal, les permissions « des rôles inférieurs » ne suffisent pas. Le propriétaire de l'organisation est au-dessus de
tous les rangs. Une tâche dont le créateur a quitté l'organisation compte comme créée par un rang inférieur à tous.

## Valeurs par défaut des rôles système

| Rôle | Permissions Tâches par défaut |
|---|---|
| **OWNER**, **ADMIN** | Toutes |
| **MEMBER** | **Créer des tâches** seulement |
| **GUEST** | Aucune : un invité ne crée pas de tâche, mais garde tous les droits sur une tâche dont il est assigné |

## Régler les permissions Tâches d'un space

Les permissions **Tâches** se règlent par space : dans les paramètres du space, l'onglet **Permissions** donne à
chaque rôle **Hériter** (la valeur du rôle), **Autoriser** ou **Refuser**. Voir
[Espaces et catégories](../02-communication/espaces-et-categories.md#regler-les-permissions-d-un-space).

Les tâches perso suivent la valeur réglée sur le rôle, sans réglage par space.

Déplacer une tâche vers un autre space demande **Créer des tâches** dans le space d'arrivée.

## Les tags

Tout membre de l'organisation peut créer un tag. Le serveur autorise à le renommer ou le supprimer son créateur, le
propriétaire et les membres ayant **Modifier toutes les tâches** ; dans l'interface, seul le créateur du tag voit
les boutons **Renommer** et **Supprimer**.

## Messages d'erreur fréquents

| Message | Raison |
|---|---|
| « Vous n'avez pas la permission de créer une tâche. » | **Créer des tâches** est refusé dans ce space. |
| « Vous n'avez pas accès à cet espace. » | Vous n'êtes pas membre du space de la tâche. |
| « Vous ne pouvez modifier que les tâches de rôles inférieurs. » | Votre permission est limitée aux rôles inférieurs, et le créateur a un rang égal ou supérieur. |
| « Vous ne pouvez pas créer de tâche dans ce space. » | Déplacement vers un space où **Créer des tâches** vous est refusé. |
| « Le module Tâches n'est pas activé pour cette organisation. » | Le module est désactivé dans **Paramètres généraux**. |
| « Le module Tâches a été désactivé par l'administrateur pour cette organisation. » | La fonction n'est pas incluse dans l'organisation par l'administrateur de l'instance. |

## Voir aussi

- [Tâches](./index.md)
- [Espaces et catégories](../02-communication/espaces-et-categories.md)
- [Archiver et supprimer](./archives.md)
