---
title: Membres
description: Paramètres › Membres - la liste des membres de l'organisation, chercher et filtrer par rôle, donner ou retirer des rôles, exclure un membre, et les places de l'organisation (1 000 au plus).
order: 4
group: Personnes
audience: [admin-org]
module: admin
keywords: [membres, équipe, utilisateurs, liste des membres, rôle d'un membre, attribuer un rôle, exclure, expulser, retirer un membre, places, capacité, limite de membres, sièges]
updated: 2026-12-22
---

# Membres

La page **Paramètres › Membres** liste les personnes de l'organisation et leurs rôles. On y donne ou retire des
rôles, et on y exclut un membre. Réservée aux membres ayant la permission **Gérer les membres** ; donner ou retirer
des rôles demande en plus **Rôles et permissions**.

![La page Membres, avec quatre repères numérotés](./captures/membres-light.webp)
![La page Membres, avec quatre repères numérotés](./captures/membres-dark.webp)

1. **Les places** : membres et invitations en attente, sur la limite de l'organisation.
2. **Le filtre par rôle** et la recherche.
3. **Un membre** : son nom, ses rôles et sa date d'arrivée.
4. **Le menu d'un membre** (les trois points) : ses rôles, et **Exclure de l'organisation…**.

## Les places de l'organisation

Une organisation compte au plus **1 000 places**. Chaque membre en prend une, et chaque invitation par e-mail en
attente aussi, tant qu'elle n'a pas expiré. Un lien d'invitation ne prend une place qu'au moment où quelqu'un
l'accepte (voir [Invitations](./invitations.md)).

La jauge en haut de la page montre les membres et les invitations en attente sur le total des places. Quand
l'organisation est complète, plus personne ne peut la rejoindre ni être invité.

## Trouver un membre

- **Rechercher un nom ou un e-mail** filtre la liste au fil de la frappe.
- Le filtre par rôle (**Tous les rôles** par défaut) n'affiche que les membres d'un rôle. Depuis la page
  [Rôles et permissions](./roles-et-permissions.md), le nombre de membres d'un rôle mène ici, déjà filtré.

Le bouton **Inviter**, en haut de la page, ouvre [Invitations](./invitations.md). La liste s'affiche par 50
membres ; le bouton en bas de liste affiche les suivants. Cliquez sur un nom pour ouvrir le profil de la personne.
Votre ligne porte la mention **Vous**, celle du propriétaire **Propriétaire**.

## Donner ou retirer des rôles

Un membre peut avoir plusieurs rôles. Ses droits sont la somme de ses rôles, sauf qu'une permission **Interdite**
par l'un d'eux l'emporte sur les autres (voir
[Rôles et permissions](./roles-et-permissions.md#les-trois-etats-d-une-permission)).

1. Cliquez sur les trois points de la ligne du membre.
2. Sous **Rôles de …**, cochez ou décochez les rôles.

Le changement s'enregistre aussitôt. Certains rôles ne se cochent pas, avec la raison à côté :

- **rang égal ou supérieur** : vous ne donnez ni ne retirez un rôle placé au même rang que le vôtre ou au-dessus ;
- **permissions en plus** : le rôle accorde des permissions que vous n'avez pas vous-même.

Le propriétaire n'a pas ces limites.

## Exclure un membre

1. Cliquez sur les trois points de la ligne du membre, puis **Exclure de l'organisation…**.
2. Confirmez avec **Exclure**.

Le membre perd aussitôt l'accès à l'organisation et à tous ses spaces. Les clés de chiffrement des spaces et des
salons dont il faisait partie sont renouvelées en arrière-plan : il ne pourra pas lire ce qui s'écrira ensuite.
Une personne exclue peut revenir si on l'invite de nouveau.

## Sur qui pouvez-vous agir ?

Seulement sur les membres dont le rang est strictement en dessous du vôtre. Pour les autres, un cadenas remplace le
menu ; survolez-le pour la raison :

- **Vous ne pouvez pas modifier votre propre compte ici** ;
- **Le propriétaire ne peut pas être modifié** ;
- **Membre de rang égal ou supérieur au vôtre**.

Le propriétaire peut agir sur tous les autres membres.

## Voir aussi

- [Invitations](./invitations.md)
- [Rôles et permissions](./roles-et-permissions.md)
- [Organisations](../01-prise-en-main/organisations.md) : rejoindre ou quitter une organisation
