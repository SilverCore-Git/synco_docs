---
title: Invitations
description: Paramètres › Invitations - inviter des personnes par e-mail (valable 7 jours), créer des liens d'invitation (durée et nombre de personnes), les recopier, les renvoyer et les révoquer.
order: 5
group: Personnes
audience: [admin-org]
module: admin
keywords: [inviter, invitation, lien d'invitation, code d'invitation, e-mail, mail, rejoindre, renvoyer, révoquer, expiration, nombre d'utilisations, nouveaux membres, onboarding]
updated: 2026-12-22
---

# Invitations

La page **Paramètres › Invitations** fait entrer de nouvelles personnes dans l'organisation, de deux façons : une
invitation nominative par e-mail, ou un lien d'invitation à partager. Réservée aux membres ayant la permission
**Gérer les membres**.

![La page Invitations, avec trois repères numérotés](./captures/invitations-light.webp)
![La page Invitations, avec trois repères numérotés](./captures/invitations-dark.webp)

1. **Inviter par e-mail** : les adresses à inviter, puis l'envoi.
2. **Les invitations en attente**, à renvoyer ou à révoquer.
3. **Liens d'invitation** : créer un lien, puis la liste des liens existants.

## Inviter par e-mail

1. Dans **Inviter par e-mail**, saisissez une ou plusieurs adresses dans **Adresses e-mail à inviter**. Séparez-les
   par une virgule ou un retour à la ligne, 20 au plus à la fois. Une adresse invalide est signalée en rouge.
2. Cliquez sur **Envoyer l'invitation** (ou **Envoyer 3 invitations**, selon le nombre).

Chaque personne reçoit un e-mail avec son invitation, valable **7 jours**. Chaque invitation en attente réserve une
place de l'organisation (voir [Membres](./membres.md#les-places-de-l-organisation)). Une personne déjà membre n'est pas
invitée.

## Suivre les invitations en attente

La liste **En attente** montre les invitations par e-mail non encore acceptées, avec une recherche par adresse.

- **Renvoyer** : envoie une nouvelle invitation, de nouveau valable 7 jours ; elle remplace la précédente.
- Le bouton **Révoquer l'invitation** l'annule, après confirmation, et libère sa place.

Une invitation qui expire libère aussi sa place.

## Créer un lien d'invitation

Un lien d'invitation se partage où vous voulez (message, document, intranet). Toute personne qui l'a peut rejoindre
l'organisation tant qu'il est valable et qu'il reste des places.

1. Dans **Liens d'invitation**, choisissez la durée de validité : **1 heure**, **24 heures**, **7 jours** ou
   **30 jours**.
2. Choisissez le nombre de personnes : **Jusqu'à 1 personne**, **5**, **10**, **25**, ou **Sans limite de
   personnes**.
3. Cliquez sur **Créer un lien**, puis sur **Copier le lien**.

Un lien ne prend une place qu'à l'arrivée de chaque personne. Le lien créé reste dans la liste, où vous pourrez le
recopier.

## Gérer les liens existants

La liste montre chaque lien : son code, qui l'a créé et quand, ses utilisations sur le maximum, et son
expiration. Un lien qui a atteint son nombre de personnes est marqué **Épuisé**.

- **Copier** recopie le lien complet.
- Le bouton **Révoquer le lien** le désactive, après confirmation : plus personne ne peut l'utiliser.

## Ce qu'il faut savoir

- Rejoindre par un lien ou une invitation demande un compte Synco (voir
  [Organisations](../01-prise-en-main/organisations.md)).
- Quand l'organisation est complète, ni l'envoi d'invitations ni la création de liens ne sont possibles.
- Un lien partagé largement fait entrer n'importe qui : préférez une courte durée et un nombre de personnes limité.

## Voir aussi

- [Membres](./membres.md)
- [Configuration guidée](./configuration.md) : inviter dès la mise en place
