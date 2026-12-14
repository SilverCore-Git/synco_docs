---
title: Salons vocaux
description: Rejoindre un salon vocal, régler micro, caméra, enceinte et suppression de bruit, partager son écran, gérer les participants (volume, micro coupé, expulsion) et comprendre le badge de chiffrement.
order: 6
group: Parler
audience: [membre]
module: socle
keywords: [salon vocal, vocal, appel de groupe, réunion, visio, visioconférence, rejoindre l'appel, micro, caméra, webcam, partage d'écran, enceinte, haut-parleur, suppression de bruit, réduction de bruit, couper le son, raccrocher, expulser, volume, chiffré, non chiffré, LiveKit]
updated: 2026-12-14
---

# Salons vocaux

Un salon vocal accueille des appels de groupe : voix, caméra et partage d'écran. Il se trouve dans la barre latérale
d'un space, comme les salons textuels, et affiche le nombre et le nom des personnes connectées. Les salons vocaux font
partie du socle : ils ne se désactivent pas.

## Rejoindre un salon vocal

1. Cliquez sur le salon vocal dans la barre latérale.
2. Cliquez sur **Rejoindre l'appel**. Le bouton affiche **Connexion...** pendant la connexion.

Votre navigateur ou votre système peut vous demander l'accès au micro : acceptez-le.

Pour rejoindre un salon occupé depuis l'accueil, utilisez **Rejoindre** sur la carte du prochain évènement (voir
[Accueil de l'organisation](../01-prise-en-main/accueil-organisation.md)).

## Les commandes de l'appel

La barre de commandes, en bas de l'appel, propose :

| Commande | Ce qu'elle fait |
|---|---|
| **Partager l'écran** / **Arrêter le partage d'écran** | Partage un écran ou une fenêtre. Son menu règle la résolution et le nombre d'images par seconde. |
| **Activer la caméra** / **Désactiver la caméra** | Son menu choisit la caméra (**Par défaut** ou un autre appareil) et la qualité vidéo : **Auto**, **Basse**, **Moyenne** ou **Haute**. |
| **Couper le micro** / **Activer le micro** | Son menu choisit le **Microphone** et active la **Suppression de bruit**. |
| **Couper le son** / **Réactiver le son** | Coupe tout le son entrant. Son menu choisit l'**Enceinte**. |
| **Inviter un membre** | Invite des membres de l'organisation à rejoindre l'appel (voir [Invités vocaux](./invites-vocaux.md)). |
| **Raccrocher** | Quitte le salon. |

Le choix de l'enceinte dépend du navigateur : quand il ne le permet pas, Synco l'indique.

Pendant l'appel, la carte utilisateur, en bas à gauche, garde les commandes essentielles (micro, son, caméra, partage
d'écran, **Raccrocher**) et le nom du salon, même si vous naviguez ailleurs dans l'organisation. Elle affiche aussi la
latence de la connexion en millisecondes.

## Agrandir une vidéo

Un clic sur la vidéo d'un participant ou sur un partage d'écran la met en avant. **Plein écran** l'affiche sur tout
l'écran.

## Gérer les participants

Un clic sur un participant ouvre son menu :

- **Volume** : de 0 à 200 %, pour vous seul ;
- **Couper le micro** / **Réactiver le micro** de ce participant : réservé aux rôles ayant **Couper le micro des
  autres** ;
- **Expulser du salon** : réservé aux rôles ayant **Expulser d'un salon vocal**. Synco demande confirmation
  (**Expulser ce participant ?**).

## Le badge de chiffrement

Un badge indique si l'appel est **Chiffré** ou **Non chiffré**.

- **Chiffré** : la voix, la vidéo et le partage d'écran sont chiffrés avec la clé du salon, sur les appareils des
  participants. Le serveur qui relaie l'appel ne peut pas les déchiffrer.
- **Non chiffré** : Synco l'explique : **Cet appel n'est pas chiffré de bout en bout : le serveur peut techniquement en
  voir le contenu.** Évitez alors d'y échanger des informations sensibles.

Le détail des cas où un appel n'est pas chiffré est dans
[Sécurité : salons vocaux](../securite/07-salons-vocaux-livekit.md).

## Ce que les salons vocaux ne font pas

- Synco ne propose pas d'enregistrement des appels.
- Le volume réglé pour un participant ne change rien pour les autres.

## Voir aussi

- [Salons](./salons.md)
- [Invités vocaux](./invites-vocaux.md)
- [Appels privés](./appels-prives.md)
- [Se repérer dans l'interface](../01-prise-en-main/interface.md)
