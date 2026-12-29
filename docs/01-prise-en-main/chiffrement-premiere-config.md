---
title: Activer le chiffrement et ouvrir ses messages
description: Protéger ses messages à la première connexion, choisir le verrou de l'appareil, garder sa clé de récupération, connecter un nouvel appareil et retrouver l'accès sans appareil.
order: 3
group: Démarrer
audience: [membre]
module: socle
keywords: [chiffrement, E2EE, bout en bout, PIN, code PIN, clé de récupération, passkey, empreinte, Synco Extension, coffre, QR code, nouvel appareil, déverrouiller, ouvrir mes messages, v4, multi-appareil, repartir de zéro]
updated: 2026-12-29
---

# Activer le chiffrement et ouvrir ses messages

Vos messages sont chiffrés de bout en bout : seuls vous et vos interlocuteurs peuvent les lire, pas même Synco. Pour
cela, chacun de vos appareils garde vos clés sous un verrou. Ce chapitre explique la première configuration,
l'ouverture des messages à chaque lancement et la connexion d'un nouvel appareil. Pour savoir comment ce chiffrement
fonctionne, voir [Comprendre le chiffrement de bout en bout](./comprendre-le-chiffrement.md).

## Protéger ses messages à la première connexion

À la première connexion d'un compte, Synco affiche l'écran **Protégez vos messages**, en deux étapes : **Cet
appareil**, puis **Clé de récupération**.

1. Sous **Pour ouvrir Synco**, Synco indique le verrou qu'il a choisi pour cet appareil (voir la section suivante).
   Cliquez sur **Continuer** et suivez la demande de votre appareil (empreinte, visage, code, autorisation).
2. Synco affiche votre **clé de récupération**. Téléchargez-la (fichier `synco-cle-de-recuperation.txt`), copiez-la
   ou cochez **Je l'ai notée autrement**. Elle ne sera plus affichée ensuite.
3. Cliquez sur **Terminer**.

Si vous cliquez sur **Continuer sans clé**, Synco demande confirmation : sans clé de récupération, perdre tous vos
appareils rend vos messages illisibles pour toujours. Vous pourrez créer une clé plus tard dans **Paramètres ›
Sécurité**.

## Quel verrou protège mon appareil ?

Synco choisit le verrou le plus protecteur disponible sur l'appareil :

| Appareil | Verrou |
|---|---|
| Application de bureau | **Trousseau sécurisé du système** |
| Application mobile | **Empreinte ou code du téléphone** |
| Navigateur, avec passkey | **Passkey : empreinte, visage ou code** |
| Navigateur, avec Synco Extension | **Synco Extension** |
| Navigateur, sinon | **Code PIN à 4 chiffres**, propre à ce navigateur |

Dans un navigateur, Synco tente d'abord une passkey quand le navigateur indique qu'il en gère, puis Synco Extension si
elle est installée et répond, et retombe sinon sur un code PIN local. Si vous annulez la demande de passkey, le bouton
**Utiliser plutôt un code PIN** apparaît.

Le code PIN local n'est jamais envoyé au serveur. C'est le verrou le moins protecteur : vous pouvez en changer plus
tard dans **Paramètres › Appareils** (voir [Appareils et sécurité](./appareils-et-securite.md)).

## Ouvrir ses messages à chaque lancement

À chaque ouverture, Synco affiche **Ouvrez vos messages** et vous demande le verrou de cet appareil : passkey,
empreinte, autorisation dans la fenêtre de Synco Extension ou code PIN local.

### Que se passe-t-il si je me trompe de code PIN local ?

Les cinq premières erreurs sont sans conséquence. Ensuite, chaque erreur impose une attente avant le prochain essai :
30 secondes, puis 2 minutes, 10 minutes, 1 heure et 24 heures. Après 10 erreurs, les clés de cet appareil sont
effacées : il faut le connecter de nouveau, depuis un autre appareil ou avec un accès de secours.

### Synco Extension ne répond pas

Si l'appareil est verrouillé par Synco Extension et qu'elle ne répond pas, Synco affiche **Synco Extension ne répond
pas**. Elle est sans doute désactivée : vos clés sont toujours dedans. Réactivez-la dans votre navigateur, autorisez-la
sur le site de Synco, puis cliquez sur **Réessayer**.

Si elle a été désinstallée, ses clés sont effacées : connectez cet appareil autrement (section suivante).

## Connecter un nouvel appareil

Un nouvel appareil se connecte à partir d'un appareil déjà connecté à votre compte. Vos clés passent de l'un à l'autre
sous cadenas : Synco les transporte sans pouvoir les lire.

![Le nouvel appareil affiche un QR code, l'appareil déjà connecté le scanne. Les deux affichent le même code de confirmation, puis vos clés passent de l'un à l'autre, sous cadenas.](./captures/schema-nouvel-appareil-light.webp)
![Le nouvel appareil affiche un QR code, l'appareil déjà connecté le scanne. Les deux affichent le même code de confirmation, puis vos clés passent de l'un à l'autre, sous cadenas.](./captures/schema-nouvel-appareil-dark.webp)

1. Sur le nouvel appareil, connectez-vous à Synco. L'écran **Connecter cet appareil** affiche un QR code.
2. Sur un appareil déjà connecté, ouvrez **Paramètres › Appareils**, choisissez **Ajouter un appareil** et scannez le
   QR code. Sans caméra, recopiez plutôt le code affiché sous le QR code.
3. Les deux appareils affichent un **code de confirmation**. Comparez-les :
   - identiques, validez ;
   - différents, refusez : quelqu'un tente peut-être d'intercepter la connexion.

Le QR code est valable 5 minutes. Passé ce délai, Synco affiche **Code expiré** : cliquez sur **Nouveau code**.

Un compte peut avoir au plus 20 appareils connectés. Chaque ajout ou retrait d'appareil vous est signalé par e-mail.

## Retrouver l'accès sans appareil connecté

Si vous n'avez plus aucun appareil connecté, cliquez sur **Je n'ai plus aucun appareil connecté**, puis sur **Utiliser
un accès de secours**. Trois possibilités :

- **Clé de récupération** : saisissez les 56 caractères reçus à l'activation (tirets et espaces facultatifs), puis
  **Connecter cet appareil**.
- **Code PIN de récupération** : le code à 4 chiffres choisi dans vos paramètres, si vous avez activé cette option.
  Vous avez 10 essais ; ensuite, cette récupération est bloquée.
- **Repartir de zéro** : si vous n'avez ni appareil ni clé. Vous ne pourrez plus lire vos anciens messages et vos
  autres appareils seront déconnectés. Pour confirmer, tapez `REINITIALISER`, puis saisissez le code à 6 chiffres
  envoyé à votre adresse e-mail.

> **Attention :** personne ne peut récupérer des messages chiffrés sans appareil, sans clé de récupération et sans
> code PIN de récupération, pas même Synco.

## Renforcer la protection avec Synco Extension

Dans un navigateur protégé par un simple code PIN local, Synco propose après quelques secondes **Renforcez la
protection de cet appareil** : Synco Extension garde vos clés hors de la page web.

- **Installer (30 s)** ouvre la boutique d'extensions de votre navigateur. Ajoutez-la : la page se recharge d'elle-même.
- **Plus tard** masque la proposition pendant 30 jours.

La proposition n'apparaît que si votre navigateur dispose d'une boutique pour Synco Extension. Voir aussi
[Appareils et sécurité](./appareils-et-securite.md).

## Passer au chiffrement multi-appareil (anciens comptes)

Les comptes créés avant le chiffrement multi-appareil s'ouvrent encore avec un code PIN. À chaque ouverture, Synco
propose **Nouveau : chiffrement multi-appareil** : vos messages sur tous vos appareils, sans code PIN à retenir.

1. Cliquez sur **Activer**.
2. Saisissez votre code PIN une dernière fois.
3. Choisissez comment déverrouiller cet appareil et gardez votre clé de récupération.

**Pas maintenant** reporte la proposition au lancement suivant. Elle reste disponible dans **Paramètres › Appareils**.

> **Attention :** après la mise à niveau, les anciennes versions de l'application ne pourront plus ouvrir ce compte.
> Mettez à jour Synco sur tous vos appareils.

Les comptes déjà multi-appareil reçoivent, eux, une autre proposition : voir
[Passer au nouveau chiffrement](./nouveau-chiffrement.md).

## Voir aussi

- [Comprendre le chiffrement de bout en bout](./comprendre-le-chiffrement.md)
- [Passer au nouveau chiffrement](./nouveau-chiffrement.md)
- [Appareils et sécurité](./appareils-et-securite.md)
- [Compte et connexion](./compte-et-connexion.md)
- [Sécurité : chiffrement multi-appareil](../securite/13-e2ee-v4-multi-appareil.md)
- [Sécurité : chiffrement post-quantique](../securite/15-e2ee-v5-post-quantique.md)
