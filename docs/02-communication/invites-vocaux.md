---
title: Invités vocaux
description: Inviter des membres dans un salon vocal, créer un lien d'invitation pour une personne extérieure à l'organisation, régler sa durée, le révoquer, et ce que voit l'invité.
order: 9
group: Parler
audience: [membre, admin-org]
module: socle
keywords: [invité, invité vocal, invitation vocale, lien d'invitation, lien vocal, personne extérieure, externe, client, partenaire, appel vocal privé, révoquer un lien, inviter un membre dans un vocal]
updated: 2026-12-21
---

# Invités vocaux

Un salon vocal peut accueillir deux sortes d'invités : des membres de l'organisation, prévenus par une invitation, et
des personnes extérieures, qui entrent par un lien. Ce chapitre explique les deux, et pourquoi les liens extérieurs ne
fonctionnent que sur les salons non chiffrés.

## Inviter des membres dans un salon vocal

1. Faites un clic droit sur le salon vocal dans la barre latérale et choisissez **Inviter un membre** ; quand des
   personnes sont déjà connectées, l'icône **Inviter un membre** apparaît aussi au survol du salon.
2. Dans **Inviter dans « … »**, cherchez les membres (**Rechercher un membre...**) et cochez-les.
3. Cliquez sur **Envoyer**.

Les membres choisis reçoivent une invitation à rejoindre l'appel. Pendant un appel, le menu **⋯** de l'en-tête du salon,
entrée **Inviter des personnes**, ouvre la même fenêtre.

## Créer un lien pour une personne extérieure

Réservé au créateur du salon, au propriétaire de l'organisation et aux rôles ayant **Inviter dans un thread**.

1. Faites un clic droit sur le salon vocal et choisissez **Gérer les liens d'invitation**. Pendant un appel, la même
   entrée est dans le menu **⋯** de l'en-tête du salon.
2. Choisissez la durée du lien : **Expire dans 1 heure**, **Expire dans 24 heures**, **Expire dans 7 jours** ou
   **N'expire jamais**.
3. Cliquez sur **Générer un nouveau lien**, puis **Copier le lien**.
4. Envoyez le lien à la personne invitée.

La fenêtre **Liens d'invitation** liste les **Liens actifs pour ce salon**. **Supprimer le lien (révoquer)** désactive
un lien immédiatement.

> **Attention :** toute personne qui reçoit un lien actif peut entrer dans le salon. Préférez une durée courte et
> révoquez le lien après la réunion.

## Pourquoi mon invité ne peut-il pas entrer ?

Un salon vocal **chiffré de bout en bout** refuse les invités extérieurs : l'invité voit **Ce salon vocal est chiffré
de bout en bout : il n'accepte pas d'invités externes.** Une personne extérieure n'a pas la clé du salon, et Synco
refuse de dégrader le chiffrement pour l'accueillir.

Les liens extérieurs ne servent donc que pour les salons vocaux sans chiffrement de bout en bout. Pour parler avec une
personne extérieure dans un salon chiffré, il faut d'abord qu'elle devienne membre de l'organisation et du salon.

Autres causes :

- **le lien a expiré** ou a été révoqué ;
- **le lien a atteint son nombre d'utilisations**.

## Ce que voit l'invité

1. L'invité ouvre le lien. Synco lui demande de se connecter : il lui faut un compte Synco, mais pas d'être membre de
   l'organisation.
2. La page **Appel Vocal Privé** affiche **Connexion au salon vocal en cours...**, puis l'appel, avec le nom des
   participants.
3. En partant, il voit **Vous avez quitté le salon.**

L'invité n'a accès qu'à ce salon vocal : ni aux autres salons, ni aux messages, ni aux fichiers de l'organisation. Le
badge de l'appel indique **Non chiffré** pendant sa présence.

## Voir aussi

- [Salons vocaux](./salons-vocaux.md)
- [Salons](./salons.md)
- [Organisations](../01-prise-en-main/organisations.md)
- [Sécurité : salons vocaux](../securite/07-salons-vocaux-livekit.md)
