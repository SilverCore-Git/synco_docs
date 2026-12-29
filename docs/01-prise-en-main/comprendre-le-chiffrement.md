---
title: Comprendre le chiffrement de bout en bout
description: Le chiffrement de Synco expliqué en schémas, sans termes techniques - le trajet d'un message, la clé d'un salon, le départ d'un membre, ce qui ouvre vos messages, et ce que Synco voit quand même.
order: 3
group: Démarrer
audience: [membre]
module: socle
keywords: [E2EE, chiffrement, bout en bout, schéma, comment ça marche, clé, cadenas, confidentialité, qui peut lire mes messages, Synco peut lire, serveur, métadonnées, sécurité, vie privée]
updated: 2026-12-29
---

# Comprendre le chiffrement de bout en bout

Un message chiffré de bout en bout est fermé sur votre appareil et ne s'ouvre que sur ceux de vos interlocuteurs. Entre
les deux, personne ne peut le lire, pas même Synco. Cette page l'explique en schémas. Partout, **le vert montre une clé ou
ce qu'elle permet de lire**.

## Que devient un message que j'envoie ?

Votre appareil ferme le message avant l'envoi. Les serveurs de Synco le transportent et le gardent, mais ils n'ont pas la
clé. L'appareil de votre interlocuteur l'ouvre.

![Le message est lisible sur votre appareil et sur celui de Karim. Entre les deux, les serveurs de Synco ne transportent qu'un message fermé.](./captures/schema-trajet-message-light.webp)
![Le message est lisible sur votre appareil et sur celui de Karim. Entre les deux, les serveurs de Synco ne transportent qu'un message fermé.](./captures/schema-trajet-message-dark.webp)

Les messages des salons, les messages privés et les fichiers suivent ce principe. Les appels aussi, quand le badge ou le
panneau de sécurité de l'appel l'indique : voir [Salons vocaux](../02-communication/salons-vocaux.md#le-badge-de-chiffrement)
et [Appels privés](../02-communication/appels-prives.md).

## Comment tout un salon peut-il lire le même message ?

Chaque salon a sa propre clé, qui ouvre tous ses messages. Chaque membre en reçoit une copie, enfermée dans un cadenas que
lui seul peut ouvrir. Synco distribue ces cadenas sans pouvoir les ouvrir.

![La clé du salon Chantiers est remise à Camille, Karim, Inès et aux autres membres, chacun dans son propre cadenas.](./captures/schema-cle-salon-light.webp)
![La clé du salon Chantiers est remise à Camille, Karim, Inès et aux autres membres, chacun dans son propre cadenas.](./captures/schema-cle-salon-dark.webp)

La copie d'un nouveau membre est préparée par l'appareil d'un membre qui a déjà la clé. Si aucun n'est connecté à Synco, le
nouveau membre attend un peu avant de pouvoir lire.

## Et quand un membre quitte un salon ?

Synco ne lui envoie plus rien, et le salon change de clé si ce renouvellement est activé sur le serveur. Les membres
restants reçoivent la nouvelle clé et gardent l'accès aux anciens messages. L'ancienne clé n'ouvre pas la suite.

![Avant le départ, Camille, Karim et Julien ont la même clé. Après, Camille et Karim ont une nouvelle clé, qui ouvre les nouveaux et les anciens messages. La clé de Julien n'ouvre pas la suite.](./captures/schema-depart-membre-light.webp)
![Avant le départ, Camille, Karim et Julien ont la même clé. Après, Camille et Karim ont une nouvelle clé, qui ouvre les nouveaux et les anciens messages. La clé de Julien n'ouvre pas la suite.](./captures/schema-depart-membre-dark.webp)

Un départ n'efface pas ce que la personne a déjà lu ou copié.

## Qu'est-ce qui peut ouvrir mes messages ?

Trois choses seulement :

- **un appareil déjà connecté** à votre compte, avec son verrou (empreinte, passkey, code…) ;
- **votre clé de récupération**, les 56 caractères affichés à l'activation ;
- **votre code PIN de récupération**, si vous l'avez activé.

![Vos clés s'ouvrent avec un appareil déjà connecté, la clé de récupération ou le code PIN de récupération. Sans aucun des trois, personne ne peut rouvrir vos messages.](./captures/schema-acces-cles-light.webp)
![Vos clés s'ouvrent avec un appareil déjà connecté, la clé de récupération ou le code PIN de récupération. Sans aucun des trois, personne ne peut rouvrir vos messages.](./captures/schema-acces-cles-dark.webp)

> **Attention :** si vous perdez les trois, vos anciens messages sont illisibles pour toujours. Gardez votre clé de
> récupération en lieu sûr et connectez un second appareil.

Votre mot de passe n'ouvre pas vos messages : il sert seulement à vous connecter à Synco. Un compte créé avant le
chiffrement multi-appareil s'ouvre encore avec son code PIN, sans ces trois accès, jusqu'à sa mise à niveau.

## Que voit Synco quand même ?

Le chiffrement cache **ce que** vous écrivez, pas le fait que vous écriviez. Synco connaît :

- qui écrit, dans quelle conversation et à quelle heure ;
- la taille des messages et des fichiers ;
- les réactions (👍) et les personnes mentionnées.

Certains contenus ne sont **pas** chiffrés de bout en bout :

- les tâches et l'agenda ;
- les messages postés par un outil extérieur, marqués **Non chiffré** ;
- certaines conversations avec Synco AI : voir [Confidentialité de Synco AI](../03-synco-ai/confidentialite.md).

Enfin, dans un navigateur, c'est Synco qui fournit le programme de chiffrement à chaque visite. Les applications de bureau
et mobiles, installées sur votre appareil, donnent une garantie plus forte.

## Voir aussi

- [Activer le chiffrement et ouvrir ses messages](./chiffrement-premiere-config.md)
- [Appareils et sécurité](./appareils-et-securite.md)
- [Passer au nouveau chiffrement](./nouveau-chiffrement.md)
- [Sécurité : périmètre et limites](../securite/12-perimetre-limites-modele-de-menace.md)
