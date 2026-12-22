---
title: Accueil de l'organisation
description: La page Accueil d'une organisation (bouton Général de la Spacebar) et ses cartes - ce qui attend une réponse, vos tâches, le prochain évènement, les prochaines heures, les salons vocaux occupés et les spaces actifs.
order: 6
group: Se repérer
audience: [membre]
module: socle
keywords: [accueil, tableau de bord, dashboard, général, home, à vous de répondre, notifications, mes tâches, tableau blanc, actions rapides, prochain évènement, prochaines heures, espaces actifs, vocal en cours, tout marquer comme lu]
updated: 2026-12-22
---

# Accueil de l'organisation

L'accueil est la première page d'une organisation : il résume ce qui vous attend. On l'ouvre avec l'icône **Général**
de la Spacebar. Son contenu dépend des modules activés dans l'organisation : sans le module Tâches ou Agenda, les
cartes correspondantes n'apparaissent pas.

![L'accueil d'une organisation, avec cinq repères numérotés](./captures/accueil-light.webp)
![L'accueil d'une organisation, avec cinq repères numérotés](./captures/accueil-dark.webp)

Repères de l'accueil :

1. Le résumé du moment : ce qui attend votre réponse, le prochain évènement, les tâches en retard.
2. Les actions rapides : **Nouvelle tâche**, **Nouvel évènement**, **Demander à l'IA**, **Tableau blanc**.
3. La carte **Prochain évènement**, avec les salons vocaux occupés (**Rejoindre**) et le nombre de membres en ligne.
4. La carte **À vous de répondre** et ses filtres (**Tout**, **Messages**, **Salons**, **Appels**, **Invitations**).
5. La carte **Les prochaines heures** : vos évènements des 8 prochaines heures sur une frise, puis ceux du lendemain.

## Le résumé du moment

En haut de la page, Synco affiche la date du jour, vous salue par votre prénom (**Bonjour** de 6 h à 18 h, **Bonsoir**
ensuite) et résume la situation en une courte liste, un élément par ligne, dans cet ordre :

- le nombre d'éléments qui attendent votre réponse ;
- le prochain évènement de votre agenda, s'il commence dans moins de 12 heures ou s'il est en cours ;
- le nombre de tâches en retard, en rouge.

Quand rien ne vous attend, la ligne indique **Rien ne vous attend pour le moment.**

## Les actions rapides

Sous le résumé, des boutons créent directement un élément, selon les modules activés :

- **Nouvelle tâche** (module Tâches) ;
- **Nouvel évènement** (module Agenda) ;
- **Demander à l'IA** (module Synco AI) : ouvre une nouvelle conversation avec Synco AI dans le dock, en bas à
  droite, sans quitter l'accueil (voir [Le dock Synco AI](../03-synco-ai/dock-agent.md)) ;
- **Tableau blanc** (module Tableau blanc) : ouvre votre dernier tableau blanc personnel par-dessus l'accueil (voir
  [Tableaux personnels](../07-tableau-blanc/tableaux-personnels.md)).

Les mêmes actions sont accessibles partout dans l'organisation : maintenez la touche **Maj** seule un court instant
pour faire monter la barre d'actions rapides (voir [Se repérer dans l'interface](./interface.md)).

## Le prochain évènement et les salons vocaux

La grande carte du haut montre votre **Prochain évènement** avec un compte à rebours, ou **En ce moment** s'il a
commencé, son horaire, son lieu et ses participants. Le bouton **Voir l'évènement** l'ouvre dans l'agenda. Sans évènement à venir, elle
affiche **Rien de prévu**.

Si l'évènement se tient dans un salon, son nom s'affiche à côté de l'horaire (**Salon privé**, avec un cadenas, si vous
n'y avez pas accès). Pour un salon vocal et un évènement à heure fixe, **Rejoindre** vous fait entrer dans l'appel,
de 15 minutes avant le début jusqu'à la fin de l'évènement. Avant, ou pour un salon textuel, **Ouvrir le salon**
l'affiche sans rejoindre d'appel.

La même carte liste les salons vocaux occupés de l'organisation, avec le nom du thread, du space et des participants.
**Rejoindre** vous y fait entrer directement. Sans salon occupé, elle affiche **Aucun salon vocal occupé**.

En bas de la carte, Synco indique combien de membres sont en ligne sur le total. Un clic ouvre la barre des membres.

## La carte « À vous de répondre »

Cette carte rassemble ce qui attend une réaction de votre part : messages privés, messages dans les salons, appels
manqués, invitations et évènements. Des filtres en haut de la carte les trient : **Tout**, **Messages**, **Salons**,
**Appels** et **Invitations**, avec le nombre d'éléments de chaque type.

- Cliquez sur un élément pour l'ouvrir.
- Le bouton **Tout lu**, en haut de la carte, la vide.

Quand il n'y a rien, la carte affiche **Vous êtes à jour** : aucun message, mention ou appel manqué en attente.

## La carte « Mes tâches »

Avec le module Tâches, la carte **Mes tâches** montre les tâches non terminées qui vous sont assignées ou que vous
avez créées, de la plus urgente à la moins urgente : échéance la plus proche d'abord (les tâches en retard en tête),
puis les tâches nouvelles ou mises à jour ; les tâches sans échéance viennent en dernier. Le lien **Toutes les
tâches**, en haut de la carte, ouvre le module Tâches.

La tâche à traiter en premier est mise en avant, en haut de la carte :

- elle est annoncée par **À faire en premier**, ou **En cours** si vous l'avez déjà commencée, et marquée **Nouveau**
  si elle vient de vous être assignée ou **Mis à jour** si elle a changé ;
- sous son titre, le space auquel elle appartient, ou **Perso** pour une tâche personnelle ;
- si elle a une échéance, une jauge verte, orange ou rouge indique le temps restant, avec la date d'échéance ;
- si elle a des sous-tâches, leur avancement (**2 sur 5 sous-tâches**, par exemple) ;
- les boutons **En cours** (pour une tâche pas encore commencée), **Terminer** et **Ouvrir**.

En dessous, jusqu'à quatre tâches suivantes sont listées, avec leur space et leur échéance. Le bouton rond devant
chacune la fait avancer d'un statut : **À faire** vers **En cours**, puis **En cours** vers terminée. Au-delà, un lien
**Et n autres** ouvre le module Tâches.

Le bouton **Tout lu** retire les marques **Nouveau** et **Mis à jour** des tâches de la carte.

Sans tâche en attente, elle affiche **Aucune tâche en attente**, avec le nombre de tâches terminées aujourd'hui s'il
y en a. Voir le module Tâches pour le détail.

## La carte « Les prochaines heures »

Avec le module Agenda, cette carte dessine vos 8 prochaines heures sous forme de frise : chaque évènement y occupe sa
durée réelle, et un trait marque l'heure actuelle. Les évènements sur la journée entière sont listés au-dessus.

En bas, la carte annonce les évènements du lendemain (**Demain · n évènements**). Si l'agenda ne se charge pas, un
bouton **Réessayer** apparaît.

## La carte « Espaces actifs »

Cette carte liste les spaces dont vous êtes membre, en commençant par ceux où il se passe quelque chose : d'abord ceux
où un vocal est en cours (**Vocal en cours**, avec les participants), puis ceux qui ont le plus de notifications non
lues, puis dans l'ordre de votre Spacebar. Elle affiche cinq spaces au plus ; les autres sont résumés en une ligne en
bas de la carte. La liste complète reste dans la Spacebar.

Si vous n'êtes membre d'aucun space, la carte affiche **Vous n'êtes membre d'aucun espace pour l'instant.**

## Tout marquer comme lu

L'icône à double coche **Tout marquer comme lu**, en haut à droite de la page, marque d'un coup comme lus les
éléments de la carte **À vous de répondre** et les tâches signalées dans **Mes tâches**.

## Voir aussi

- [Se repérer dans l'interface](./interface.md)
- [Notifications](./notifications.md)
- [Spaces et catégories](../02-communication/espaces-et-categories.md)
- [Salons vocaux](../02-communication/salons-vocaux.md)
