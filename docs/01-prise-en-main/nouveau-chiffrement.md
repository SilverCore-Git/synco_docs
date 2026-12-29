---
title: Passer au nouveau chiffrement
description: La fenêtre « Nouvelle version du chiffrement de bout en bout » - ce que change la migration, préparer ses autres appareils, migrer ou reporter, l'échéance et que faire si la mise à jour échoue.
order: 3
group: Démarrer
audience: [membre]
module: socle
keywords: [nouveau chiffrement, nouvelle version du chiffrement, migration, migrer, plus tard, v5, post-quantique, ordinateur quantique, échéance, appareil à reconnecter, nouvelle clé de récupération, mettre à jour mon chiffrement]
updated: 2026-12-29
---

# Passer au nouveau chiffrement

Synco propose à chaque compte de nouvelles clés, conçues pour résister aussi aux futurs ordinateurs quantiques. La mise
à jour prend quelques instants et votre historique reste lisible. Ce chapitre explique ce qu'elle change, comment
préparer vos autres appareils et ce qui se passe si vous attendez.

## Pourquoi Synco propose-t-il de nouvelles clés ?

Vos messages et vos fichiers sont protégés par des clés que vous seul détenez. Un ordinateur quantique assez puissant,
s'il existe un jour, pourrait casser les anciennes. Les nouvelles sont faites pour y résister. Elles sont créées sur votre
appareil, et Synco n'y a jamais accès.

Les messages déjà envoyés gardent leur chiffrement d'origine : la mise à jour protège surtout la suite.

## Préparer ses autres appareils

À faire **avant** de migrer, pour ne pas avoir à reconnecter vos autres appareils :

1. Sur chacun de vos autres appareils, ouvrez la dernière version de Synco.
2. Déverrouillez vos messages.

Un appareil préparé garde l'accès après la mise à jour. Les autres sont à reconnecter ; Synco vous les nomme avant de
commencer. Vos anciens messages restent lisibles, et votre clé de récupération, si vous en avez une, est remplacée.

![Après la mise à jour : rien à faire sur cet appareil ni sur un appareil préparé, un QR code à scanner pour un appareil oublié, des anciens messages toujours lisibles et une nouvelle clé de récupération.](./captures/schema-migration-light.webp)
![Après la mise à jour : rien à faire sur cet appareil ni sur un appareil préparé, un QR code à scanner pour un appareil oublié, des anciens messages toujours lisibles et une nouvelle clé de récupération.](./captures/schema-migration-dark.webp)

## Mettre à jour son chiffrement

Quand la mise à jour est ouverte, Synco affiche **Nouvelle version du chiffrement de bout en bout** après le
déverrouillage de vos messages.

![La fenêtre de mise à jour du chiffrement, avec trois repères numérotés](./captures/migration-chiffrement-light.webp)
![La fenêtre de mise à jour du chiffrement, avec trois repères numérotés](./captures/migration-chiffrement-dark.webp)

1. Ce que la mise à jour change pour vous : appareils à reconnecter, nouvelle clé de récupération, échéance.
2. **Plus tard** ferme la fenêtre. Elle revient au prochain déverrouillage.
3. **Migrer** lance la mise à jour.

Pour migrer :

1. Lisez la liste. Si un appareil est **à reconnecter ensuite** et que vous l'avez sous la main, cliquez sur **Plus
   tard** et préparez-le d'abord.
2. Cliquez sur **Migrer**, puis suivez les demandes : le verrou de l'appareil, votre code PIN de récupération si vous en
   avez un, ou votre code PIN une dernière fois si votre compte est ancien.
3. Si Synco affiche **Votre nouvelle clé de récupération**, enregistrez-la, puis cliquez sur **Terminer**.

> **Attention :** votre ancienne clé de récupération ne fonctionne plus après la mise à jour. Remplacez-la partout où
> vous l'aviez rangée.

Vous pouvez aussi lancer la mise à jour depuis **Paramètres › Sécurité**, ligne **Mettre à jour mon chiffrement**,
bouton **Migrer**.

## Reconnecter un appareil après la mise à jour

Un appareil qui n'était pas prêt n'ouvre plus vos messages. Reconnectez-le comme un nouvel appareil, avec un QR code :
voir [Connecter un nouvel appareil](./chiffrement-premiere-config.md#connecter-un-nouvel-appareil).

## Que se passe-t-il si je ne migre pas ?

La fenêtre indique une échéance, 30 jours après l'ouverture de la mise à jour. Avant cette date, rien ne change.

Après l'échéance, votre compte ne reçoit plus les nouvelles clés des salons et des espaces. Quand la clé d'un salon ou
d'un espace est renouvelée, vous ne pouvez plus y lire les messages, **anciens compris**. Vos messages privés continuent
de fonctionner.

Rien n'est perdu : vous pouvez migrer à tout moment, même longtemps après. L'accès revient quand l'appareil d'un autre
membre du salon ou de l'espace, connecté à Synco, vous a transmis la nouvelle clé.

## Pourquoi n'ai-je pas le bouton « Plus tard » ?

L'équipe de Synco peut demander la mise à jour d'un compte. La fenêtre indique alors **L'équipe de Synco demande cette
mise à jour pour continuer.** Il faut migrer pour utiliser Synco. Personne ne peut le faire à votre place : seuls vos
appareils ont vos clés.

## La mise à jour a échoué

La fenêtre affiche la raison, et le bouton devient **Réessayer**. Vérifiez votre connexion internet, puis recommencez.
Si l'erreur persiste, ouvrez un ticket (voir [Aide et support](./support.md)).

Si Synco vous a déjà montré une nouvelle clé de récupération, gardez-la : elle est valable même si la suite a échoué.

## Voir aussi

- [Comprendre le chiffrement de bout en bout](./comprendre-le-chiffrement.md)
- [Activer le chiffrement et ouvrir ses messages](./chiffrement-premiere-config.md)
- [Appareils et sécurité](./appareils-et-securite.md)
- [Sécurité : chiffrement post-quantique](../securite/15-e2ee-v5-post-quantique.md)
