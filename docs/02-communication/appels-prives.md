---
title: Appels privés
description: Appeler un membre en direct (appel à deux), répondre à un appel entrant, utiliser micro, caméra et partage d'écran, vérifier le code de sécurité de l'appel et comprendre les connexions directe et relayée.
order: 8
group: Parler
audience: [membre]
module: socle
keywords: [appel, appel privé, appeler, appel vocal, appel vidéo, visio à deux, appel entrant, décrocher, refuser, appel manqué, P2P, pair-à-pair, connexion directe, connexion relayée, code de sécurité, vérifier l'appel, interception]
updated: 2026-12-29
---

# Appels privés

Un appel privé relie deux membres, en voix et en vidéo, avec partage d'écran. Quand le réseau le permet, le son et
l'image passent directement d'un appareil à l'autre, sans transiter par les serveurs de Synco. Pour un appel à
plusieurs, utilisez un salon vocal (voir [Salons vocaux](./salons-vocaux.md)).

## Appeler un membre

- Dans une conversation privée, cliquez sur **Appeler** en haut de la conversation ;
- ou, dans la barre des membres, cliquez sur l'icône **Appel vocal** à côté du membre.

Votre correspondant a 30 secondes pour répondre. Passé ce délai, l'appel s'arrête et il reçoit une notification d'appel
manqué.

## Répondre à un appel

Un appel entrant s'affiche dans une bulle **Appel entrant**, avec le nom de la personne qui appelle. Décrochez ou
refusez. En décrochant, Synco ouvre la conversation privée avec cette personne et l'appel.

Dans l'application de bureau, l'appel entrant peut aussi s'afficher dans une petite fenêtre à part. Un appel non pris apparaît ensuite comme **Appel manqué** dans la carte **À vous de répondre** de l'accueil.

## Pendant l'appel

L'appel s'affiche en grand, avec la vidéo de votre correspondant et la vôtre en vignette. La barre de commandes est la
même que dans un salon vocal : micro, suppression de bruit, caméra, partage d'écran, choix de l'enceinte et
**Raccrocher** (voir [Salons vocaux](./salons-vocaux.md#les-commandes-de-l-appel)).

- **Minimiser** réduit l'appel pour continuer à utiliser Synco.
- Dans l'application de bureau, la barre de titre affiche alors **Appel en cours - Cliquez pour ouvrir**.

## Vérifier que l'appel n'est pas intercepté

Le panneau **Sécurité de l'appel** explique la connexion et le chiffrement. Pour exclure toute interception :

1. Cliquez sur **Vérifier le code de sécurité**. Synco affiche un code de 12 chiffres.
2. Lisez votre code à voix haute à votre correspondant, et demandez-lui de lire le sien.
3. Saisissez le code qu'il vous lit dans **Code lu par votre interlocuteur :**, puis confirmez.

Si les codes ne correspondent pas, Synco l'indique : **Ce code ne correspond pas — l'appel pourrait être intercepté.**
Ne confirmez que si les deux codes sont réellement identiques. Une fois confirmé, Synco affiche **Code vérifié pour cet
appel**. **Plus tard** referme le panneau sans vérifier.

La vérification n'est possible qu'une fois l'échange de clés terminé, quelques secondes après le début de l'appel. Le
code change à chaque appel : comparez-le de nouveau la fois suivante.

## « L'app de votre correspondant n'est pas à jour »

Ce message du panneau **Sécurité de l'appel** signale que votre correspondant utilise une ancienne version de Synco.
L'appel reste chiffré, mais avec un ancien échange de clés, qui ne résiste pas à un futur ordinateur quantique. Le code de
sécurité n'est pas disponible : vous ne pouvez pas exclure une interception.

Évitez les sujets sensibles pendant cet appel et demandez à votre correspondant de mettre Synco à jour.

## Connexion directe ou relayée ?

Le panneau **Sécurité de l'appel** indique la connexion actuelle :

- **directe** : vos deux appareils communiquent sans intermédiaire ;
- **relayée (réseau restrictif)** : le réseau empêche une connexion directe et le flux passe par un relais. Synco
  précise alors si le média reste chiffré de bout en bout, ou s'il est protégé par le chiffrement standard des appels
  web, authentifié par le code de sécurité.

Certains navigateurs ne permettent pas le second chiffrement de Synco : le panneau le signale. Vérifier le code exclut
alors toute interception. La résistance aux futurs ordinateurs quantiques n'est pas garantie pour un tel appel.

## Ce que les appels privés ne font pas

- Ils réunissent deux personnes seulement.
- Synco ne propose pas d'enregistrement des appels.

## Voir aussi

- [Messages privés](./messages-prives.md)
- [Salons vocaux](./salons-vocaux.md)
- [Sessions éphémères](./sessions-ephemeres.md)
- [Sécurité : appels privés](../securite/06-appels-prives-p2p.md)
