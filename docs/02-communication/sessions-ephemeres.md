---
title: Sessions éphémères
description: Discuter et échanger des fichiers avec un membre sans que rien ne soit conservé - lancer une session éphémère, l'accepter, envoyer des fichiers en direct, vérifier le code et fermer la session.
order: 5
group: Écrire
audience: [membre]
module: socle
keywords: [session éphémère, discussion éphémère, éphémère, sans trace, sans historique, P2P, pair-à-pair, connexion directe, conversation secrète, fichier en direct, code de vérification, connexion relayée]
updated: 2026-12-29
---

# Sessions éphémères

Une session éphémère est une discussion privée entre deux membres dont rien n'est conservé : ni sur un serveur, ni dans
une base de données. Les messages et les fichiers n'existent qu'en mémoire, le temps de la session. Elle convient aux
échanges sensibles qui ne doivent laisser aucune trace.

## En quoi est-ce différent d'un message privé ?

| | Message privé | Session éphémère |
|---|---|---|
| Historique | Conservé, chiffré | Aucun : tout disparaît à la fermeture |
| Chemin des messages | Par le serveur Synco, chiffrés | Directement d'appareil à appareil, quand c'est possible |
| Correspondant hors ligne | Il lit plus tard | Impossible : les deux doivent être connectés |
| Fichiers | Stockés, chiffrés | Transmis en direct, jamais stockés |

## Lancer une session éphémère

1. Ouvrez la conversation privée avec le membre (voir [Messages privés](./messages-prives.md)).
2. En haut de la conversation, cliquez sur le bouton de session éphémère (**Conversation P2P chiffrée de bout en
   bout.**).
3. Votre correspondant reçoit une bulle **Discussion privée** et accepte ou refuse.

Une fois la session établie, elle s'affiche par-dessus la conversation privée.

## Accepter une session éphémère

Quand un membre vous propose une session, une bulle **Discussion privée** apparaît avec son nom. Acceptez pour ouvrir la
session, ou refusez.

## Écrire et envoyer des fichiers

Le champ **Message @…** envoie vos messages directement à votre correspondant.

Pour un fichier, utilisez **Partager un fichier (chiffré, P2P)** ou déposez-le sur la session (**Déposer pour envoyer
(chiffré, P2P)**). Le fichier est transmis pendant la session ; il n'est jamais stocké.

## Comment la session est-elle protégée ?

À l'ouverture, vos deux appareils établissent une clé jetable, propre à cette session et conçue pour résister aux futurs
ordinateurs quantiques. Vos messages, vos fichiers et leurs noms sont chiffrés avec elle. Elle ne quitte jamais vos
appareils et disparaît à la fin.

L'en-tête de la session indique le type de connexion :

- **Chiffré de bout en bout, P2P** : vos appareils communiquent directement ;
- **Chiffré — connexion relayée** : le réseau empêche une connexion directe et les données passent par un relais.
  Elles restent chiffrées de bout en bout.

Le lien **en savoir plus** ouvre l'explication détaillée.

### Vérifier qu'il n'y a pas d'intermédiaire

La session affiche un **Code de vérification**. Lisez-le à voix haute avec votre correspondant, par un autre moyen
(appel, en personne) : s'il est identique des deux côtés, personne, pas même le serveur, ne s'est interposé entre vous.

### Votre correspondant a une ancienne version de Synco

Le bouclier devient jaune et indique **Protection réduite : l'app de votre correspondant n'est pas à jour**. La session
reste chiffrée, mais avec un ancien échange de clés, qui ne résiste pas à un futur ordinateur quantique, et sans code de
vérification. Évitez les sujets sensibles et demandez à votre correspondant de mettre Synco à jour.

## Fermer la session

Fermez la session avec **Fermer**. Tout ce qui a été échangé disparaît.

Si un fichier est encore en cours de transfert, Synco demande **Fermer la session ?** : fermer maintenant interrompt le
transfert. **Fermer quand même** confirme.

> **Attention :** rien d'une session éphémère ne peut être retrouvé après sa fermeture, ni par vous, ni par votre
> correspondant, ni par Synco. Si vous avez besoin d'un historique, utilisez un message privé.

## Ce que les sessions éphémères ne font pas

- Elles ne fonctionnent qu'à deux, et les deux membres doivent être connectés en même temps.
- Elles n'empêchent pas votre correspondant de copier le texte ou de faire une capture d'écran.

## Voir aussi

- [Messages privés](./messages-prives.md)
- [Appels privés](./appels-prives.md)
- [Sécurité : sessions éphémères](../securite/08-sessions-ephemeres.md)
