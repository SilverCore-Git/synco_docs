---
title: Salons
description: Créer un salon (thread) textuel ou vocal, le rendre privé ou en lecture seule, le renommer, le supprimer, le mettre en sourdine ; qui peut faire quoi.
order: 2
group: Organiser
audience: [membre, admin-org]
module: socle
keywords: [salon, thread, canal, channel, créer un salon, salon textuel, salon vocal, salon privé, lecture seule, renommer un salon, supprimer un salon, paramètres du salon, sourdine, évènement, planifier, réunion dans un salon]
updated: 2026-12-21
---

# Salons

Un salon (thread) est un fil de discussion. Un salon **textuel** accueille des messages ; un salon **vocal** accueille
des appels de groupe avec micro, caméra et partage d'écran. Les salons se trouvent dans la barre latérale d'un space ou
de l'accueil **Général**, rangés par catégories.

## Créer un salon

Réservé aux rôles ayant la permission **Créer des threads** dans le space.

1. Dans la catégorie voulue, cliquez sur le bouton de création de la catégorie ; ou faites un clic droit dans la barre
   latérale et choisissez **Créer un salon**.
2. Dans **Créer un salon**, choisissez le **Type de salon** : **Texte** ou **Vocal**.
3. Saisissez le **Nom du salon**.
4. Réglez si besoin les options **Salon Privé** et **Salon en lecture seule** (sections suivantes).
5. Cliquez sur **Créer le salon**.

## Créer un salon privé

Un salon privé n'est visible que par ses membres. L'option **Salon Privé** n'apparaît que si l'un de vos rôles a la
permission **Créer des threads privés**.

1. Activez **Salon Privé**.
2. Dans **Membres ayant accès (Lecture & Écriture)**, sélectionnez les membres du space qui y auront accès.

Si vous ne sélectionnez personne, vous serez le seul à voir ce salon.

> **Attention :** l'accès d'un salon privé ne peut pas encore être modifié après sa création. **Paramètres du salon**
> indique combien de membres y ont accès ; pour changer la liste, il faut aujourd'hui créer un nouveau salon.

## Créer un salon en lecture seule

Dans un salon en lecture seule, tout le monde lit mais seuls certains membres écrivent : annonces, consignes,
comptes rendus.

1. Activez **Salon en lecture seule**.
2. Dans **Membres autorisés à écrire**, sélectionnez les membres qui pourront écrire.

Les administrateurs de l'organisation et le créateur du salon peuvent toujours y écrire. Les rôles ayant **Gérer tous
les threads** aussi.

## Modifier un salon

Faites un clic droit sur le salon dans la barre latérale, puis **Modifier**. La fenêtre **Paramètres du salon**
permet de changer :

- le **Nom du salon** ;
- l'option **Salon en lecture seule** et les **Membres autorisés à écrire**.

Le type de salon (textuel ou vocal) ne change pas après la création. Cliquez sur **Enregistrer les modifications**.

**Modifier** n'apparaît que pour le créateur du salon et les rôles ayant **Gérer tous les threads**.

## Supprimer un salon

Clic droit sur le salon, puis **Supprimer**, et confirmez. Réservé au créateur du salon et aux rôles ayant
**Supprimer tous les threads**.

> **Attention :** la suppression d'un salon efface ses messages pour tous ses membres. Pour un salon vocal, elle efface
> aussi ses dossiers de transcription d'appels, avec tout leur contenu (voir
> [Transcription des appels](./transcription-des-appels.md)).

## Le menu d'un salon

Le clic droit sur un salon propose, selon vos droits et l'application :

- **Ouvrir dans un nouvel onglet** (application de bureau) ;
- les options de sourdine (**Désactiver les notifications** et ses durées) ;
- **Modifier** et **Supprimer** ;
- **Copier l'ID**, en mode développeur seulement.

Un salon en sourdine affiche une cloche barrée (**Notifications désactivées**). Un point signale des messages non lus.

## Un évènement d'agenda dans un salon

Avec le module Agenda, l'en-tête d'un salon textuel ou vocal propose **Planifier un évènement dans ce salon** (icône
calendrier) : la création d'un évènement s'ouvre avec ce salon comme lieu.

Quand un évènement de votre agenda se tient dans ce salon, en cours ou dans les 24 heures, son titre et son horaire
(**en cours · jusqu'à …**, **dans … min**, **à …** ou **demain à …**) s'affichent dans l'en-tête, sauf sur un petit
écran. Un clic ouvre l'évènement. Seuls vos évènements apparaissent, ceux que vous avez créés ou auxquels vous êtes
invité : lier un évènement à un salon ne le montre pas à tous ses membres.

## Les salons vocaux dans la barre latérale

Un salon vocal affiche le nombre de personnes connectées et leur nom sous le sien. Son menu (clic droit) ajoute
**Inviter un membre**, pour inviter des membres de l'organisation dans l'appel, et **Gérer les liens d'invitation**,
pour une personne extérieure (voir [Invités vocaux](./invites-vocaux.md)). Le fonctionnement des appels est décrit dans
[Salons vocaux](./salons-vocaux.md).

## Voir aussi

- [Spaces et catégories](./espaces-et-categories.md)
- [Messages](./messages.md)
- [Salons vocaux](./salons-vocaux.md)
- [Notifications](../01-prise-en-main/notifications.md)
