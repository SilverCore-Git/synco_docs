---
title: Profil de l'organisation
description: Paramètres › Profil - changer le nom et le logo de l'organisation, lire ses chiffres (membres, spaces, modules), connaître son propriétaire, et supprimer l'organisation.
order: 2
group: Organisation
audience: [admin-org]
module: admin
keywords: [profil, nom de l'organisation, renommer, logo, image, identité, propriétaire, supprimer l'organisation, fermer, identifiant, paramètres généraux]
updated: 2026-12-22
---

# Profil de l'organisation

La page **Paramètres › Profil** réunit ce que chacun voit de l'organisation (son nom, son logo) et quelques chiffres
clés. Réservée aux membres ayant la permission **Paramètres généraux** ; la suppression de l'organisation est
réservée à son propriétaire.

![La page Profil de l'organisation, avec quatre repères numérotés](./captures/profil-light.webp)
![La page Profil de l'organisation, avec quatre repères numérotés](./captures/profil-dark.webp)

1. **Le logo** : **Changer le logo**, ou **Retirer**.
2. **Le nom de l'organisation**, 64 caractères au plus.
3. **En chiffres** : membres, spaces et modules actifs.
4. **Supprimer l'organisation**, réservé au propriétaire.

## Changer le nom ou le logo

1. Ouvrez **Paramètres › Profil**.
2. Dans **Nom et logo** :
   - cliquez sur **Changer le logo** et choisissez une image carrée de 2 Mo au plus ; elle est recadrée au centre.
     Le nouveau logo porte la mention **Nouveau** tant qu'il n'est pas enregistré. **Retirer** supprime le logo :
     l'organisation affiche alors ses initiales ;
   - modifiez le **Nom de l'organisation** (le compteur indique les caractères utilisés sur 64).
3. Cliquez sur **Enregistrer** dans la barre **Modifications non enregistrées**, en bas de la page.

Le nom et le logo s'affichent dans la Spacebar, la liste des organisations et les invitations.

## Lire les chiffres de l'organisation

La section **En chiffres** résume :

- **Membres** : le nombre de membres sur la limite de l'organisation (1 000 places), et les invitations par
  e-mail en attente, qui occupent aussi une place (voir [Membres](./membres.md)) ;
- **Espaces** : le nombre de spaces et de salons ;
- **Modules** : le nombre de modules actifs, avec leurs noms (voir [Modules](./modules.md)).

L'en-tête de la page rappelle aussi la date de création de l'organisation et son créateur.

## Le propriétaire de l'organisation

La section **Propriétaire** nomme le propriétaire. C'est le seul à pouvoir supprimer l'organisation ; il a aussi tous
les droits, quels que soient les rôles. Il n'y a pas de transfert de propriété dans les paramètres.

Avec le **Mode développeur** activé (**Réglages › Apparence**), la page affiche aussi l'**Identifiant** de
l'organisation, avec un bouton pour le copier.

## Supprimer l'organisation

> **Attention :** la suppression est définitive. Elle efface tous les spaces de l'organisation, leurs messages et
> leurs fichiers.

Réservé au propriétaire. Les autres administrateurs voient **Réservé au propriétaire** à la place du bouton.

1. Dans **Supprimer l'organisation**, cliquez sur **Supprimer**.
2. Cochez la case de confirmation.
3. Tapez le nom exact de l'organisation (le collage est désactivé), puis confirmez.

## Voir aussi

- [Administrer l'organisation](./index.md)
- [Modules](./modules.md)
- [Membres](./membres.md)
