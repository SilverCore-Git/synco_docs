---
title: Dépannage
description: Comprendre et résoudre les messages d'erreur et bandeaux de Synco - connexion perdue, serveur injoignable, trop de requêtes, version trop ancienne, compte ou organisation bannis, module désactivé, messages illisibles.
order: 13
group: Aide
audience: [membre]
module: socle
keywords: [dépannage, problème, erreur, bug, connexion perdue, hors ligne, reconnexion, serveur injoignable, trop de requêtes, limite de débit, version trop ancienne, mettre à jour, banni, bannissement, compte banni, organisation bannie, module désactivé, messages illisibles, message non envoyé, lecture seule, mode développeur, ne marche pas]
updated: 2026-12-30
---

# Dépannage

Ce chapitre explique les bandeaux et écrans d'erreur que Synco peut afficher, ce qu'ils signifient et quoi faire.
Si le problème persiste, ouvrez un ticket (voir [Aide et support](./support.md)).

## « Connexion au serveur perdue. Reconnexion en cours... »

Ce bandeau apparaît quand Synco perd sa connexion en temps réel avec le serveur : réseau coupé, mise en veille,
changement de Wi-Fi. Synco se reconnecte seul ; le bandeau disparaît une fois la connexion rétablie.

Rien à faire dans la plupart des cas. Si le bandeau reste affiché, vérifiez votre connexion internet.

## « Connexion impossible »

Cet écran apparaît quand Synco ne parvient pas du tout à joindre le serveur : **Impossible de contacter le serveur.
Vérifiez votre connexion internet, puis réessayez.**

1. Vérifiez votre connexion internet.
2. Cliquez sur **Réessayer**.

Quand le serveur répond de nouveau, l'écran passe à **Reconnexion...** puis à **Connecté** avant de rendre la main.

## « Doucement, trop de requêtes »

Par sécurité, le serveur limite le nombre de requêtes qu'un compte peut envoyer en peu de temps. Au-delà, Synco
affiche **Doucement, trop de requêtes** avec un compte à rebours (**Nouvel essai possible dans … s**).

Attendez la fin du compte à rebours : le bouton passe de **Patientez...** à **Réessayer**. Rien n'est perdu.

## « Mettez Synco à jour »

Ce bandeau signale que votre version de Synco est trop ancienne pour afficher certains messages de l'agent Synco AI :
ils apparaissent en texte simple. Cliquez sur **Recharger l'app** dans le navigateur, ou mettez à jour l'application
de bureau ou mobile (voir [Applications web, bureau et mobile](./applications.md)). La croix ferme le bandeau sans
rien changer.

### Ma version n'est plus acceptée

Si l'écran **Mettez Synco à jour** occupe toute la fenêtre, votre version est trop ancienne pour le serveur. Synco affiche votre version et la version requise, et ne
s'ouvre pas avant la mise à jour :

- **dans un navigateur**, cliquez sur **Recharger la page** ;
- **dans l'application de bureau**, cliquez sur **Mettre à jour**, puis sur **Réessayer** si l'installation échoue ;
- **sur mobile**, installez la dernière version, puis rouvrez l'application.

## « Votre compte a été banni »

Un administrateur peut retirer l'accès à un compte. L'écran **Votre compte a été banni** indique
alors le motif et la date. Vous ne pouvez plus consulter vos organisations, vos messages ni vos fichiers.

- Si vous pensez qu'il s'agit d'une erreur, contactez l'administrateur de votre organisation.
- Vous gardez le droit de consulter, d'exporter et de faire effacer vos données personnelles : le lien **Mes données**
  de l'écran y mène (voir [Mes données](./mes-donnees.md)).
- **Se déconnecter** ferme la session.

## « Cette organisation a été bannie »

Quand une organisation est bannie, personne ne peut plus l'ouvrir, y écrire ou la modifier, pas même son propriétaire.
L'écran indique le motif et la date. Vos autres organisations restent accessibles normalement : **Revenir à mes
organisations**.

## « Ce module a été désactivé pour l'organisation »

Si un administrateur désactive un module (Tâches, Fichiers, Agenda, Synco AI) pendant que vous l'utilisez, Synco
affiche ce message et vous ramène à l'accueil de l'organisation. Le module disparaît de la Spacebar. Ce n'est pas une
panne : voyez avec les administrateurs de l'organisation.

## « Vous avez été éxpulsé de cet organisation. »

Un membre autorisé vous a retiré de l'organisation. Synco vous ramène à la page de sélection deux secondes plus tard
(voir [Organisations](./organisations.md)).

## Je ne vois pas mes messages

Vos messages sont chiffrés : ils ne s'affichent que si vos clés sont ouvertes sur l'appareil.

- **Synco affiche « Ouvrez vos messages »** : déverrouillez avec le verrou de l'appareil.
- **Synco Extension ne répond pas** : réactivez-la dans le navigateur, puis **Réessayer**.
- **Nouvel appareil** : connectez-le depuis un appareil déjà connecté, ou avec un accès de secours.

Le détail est dans [Activer le chiffrement et ouvrir ses messages](./chiffrement-premiere-config.md).

## Messages et fichiers illisibles

Vos messages et vos fichiers sont chiffrés de bout en bout. Quand un appareil ne peut pas en ouvrir un, Synco affiche une
carte à sa place et dit pourquoi. Le contenu n'est pas perdu : souvent, il s'ouvre sur un autre de vos appareils.

- **« Ce message n'est pas lisible ici »** : cet appareil n'a pas la clé qui a servi à le chiffrer. Ouvrez la conversation
  sur un appareil que vous utilisiez déjà. Si vous avez choisi **Repartir de zéro**, les anciens messages restent
  illisibles pour vous.
- **« Ce message n'a pas pu être déchiffré »** : rechargez Synco. Si un seul message est touché, demandez à son auteur de
  le renvoyer.
- **« Message masqué »** : Synco n'a pas pu vérifier qui l'a écrit, et ne l'affiche donc pas. Si une ligne indique que la
  personne **a changé de clé**, cliquez sur **Vérifier** et comparez le code avec elle : ses messages s'affichent ensuite.
  Voir [La clé de mon correspondant a changé](../02-communication/messages-prives.md#la-cle-de-mon-correspondant-a-change).
- **« Cette conversation reste fermée »** : la clé reçue n'est pas celle attendue, ou son origine n'est pas prouvée. Ne
  forcez rien : prévenez un administrateur du salon, ou votre contact.
- **« Lecture seule pour le moment »** : cet appareil attend la confirmation de la clé. Elle arrive quand un membre qui
  utilise déjà la conversation l'ouvre avec une version à jour de Synco. Le bouton **Créer une nouvelle clé**, s'il
  s'affiche, permet de ne pas attendre.
- **« Message non envoyé »** : le chiffrement a échoué, rien n'est parti. Déverrouillez vos messages si Synco le demande,
  puis réessayez.

### Obtenir les détails techniques

Activez **Mode développeur** dans **Paramètres › Apparence**. Les erreurs de chiffrement montrent alors leur type, la
version de la clé et les identifiants utiles. **Copier les détails** les copie pour un ticket : ils ne contiennent ni clé
ni contenu de message.

## Je ne reçois pas de notifications

1. Vérifiez **Paramètres › Notifications** : le niveau (**Tout** ou **Mentions seulement**), le push et l'e-mail.
2. Vérifiez que le thread ou le space n'est pas en sourdine (cloche barrée, ou liste **Salons et espaces muets**).
3. Dans un navigateur, vérifiez que vous avez autorisé les notifications pour le site de Synco.

Voir [Notifications](./notifications.md).

## Voir aussi

- [Aide et support](./support.md)
- [Applications web, bureau et mobile](./applications.md)
- [Compte et connexion](./compte-et-connexion.md)
