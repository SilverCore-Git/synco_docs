---
title: Appareils et sécurité
description: Gérer les appareils qui lisent vos messages chiffrés, changer le verrou d'un appareil, préparer les accès de secours (clé et code PIN de récupération), renouveler ses clés et réagir à une alerte de changement de clé.
order: 9
group: Mon compte
audience: [membre]
module: socle
keywords: [appareils, sécurité, déconnecter un appareil, ajouter un appareil, verrou, passkey, Synco Extension, code PIN local, clé de récupération, code PIN de récupération, renouveler mes clés, appareil perdu, vol, empreinte, clé de sécurité modifiée, vérifier une clé]
updated: 2026-12-29
---

# Appareils et sécurité

Vos messages chiffrés ne s'ouvrent que sur les appareils que vous avez autorisés. Les onglets **Appareils** et
**Sécurité** de la fenêtre **Paramètres** servent à gérer ces appareils et vos accès de secours. Ils ne s'affichent en
entier que lorsque vos messages sont ouverts sur l'appareil.

## Voir ses appareils connectés

**Paramètres › Appareils** liste vos **Appareils connectés**. Pour chacun : son nom, sa plateforme, sa date d'ajout et
sa dernière activité. L'appareil sur lequel vous êtes est marqué **Cet appareil**. Au-delà de six appareils, le champ
**Rechercher un appareil…** filtre la liste.

- **Renommer** (le crayon à côté du nom) change le nom affiché d'un appareil.
- Un appareil marqué **Non certifié** n'est pas signé par votre identité : il ne reçoit aucune clé et sera retiré au
  prochain renouvellement des clés.

En haut de l'onglet, la carte **Chiffrement de bout en bout** indique si vos messages sont ouverts sur cet appareil
(**Actif**). **Verrouiller** referme la session : vos clés sont retirées de la mémoire, et il faut déverrouiller
l'appareil pour relire vos messages.

![L'onglet Appareils des paramètres du compte, avec cinq repères numérotés](./captures/appareils-light.webp)
![L'onglet Appareils des paramètres du compte, avec cinq repères numérotés](./captures/appareils-dark.webp)

1. **Verrouiller** referme la session de chiffrement sur cet appareil.
2. **Ajouter un appareil** autorise un nouvel appareil.
3. **Cet appareil**, en tête de liste, avec son verrou (**Se déverrouille avec**).
4. Un appareil **Non certifié**, qui ne reçoit aucune clé.
5. **Déconnecter** retire un appareil de votre compte.

Chaque ajout ou retrait d'appareil vous est signalé par e-mail. Un compte peut avoir au plus 20 appareils.

> **Attention :** si vous n'avez qu'un appareil, Synco vous le rappelle. Ajoutez-en un second : si le premier est
> perdu, vos messages restent accessibles.

## Ajouter un appareil

1. Sur le nouvel appareil, connectez-vous à Synco : il affiche un QR code.
2. Sur cet appareil-ci, cliquez sur **Ajouter un appareil** et scannez le QR code, ou saisissez le code affiché sous
   le QR code.
3. Si plusieurs demandes attendent, Synco vous demande laquelle est la vôtre.
4. Vérifiez que le **Code de confirmation** est identique sur les deux appareils, cochez **C'est mon appareil, et je
   viens de lancer cette demande.**, puis cliquez sur **Autoriser**.

Si les codes diffèrent, refusez la connexion sur le nouvel appareil. Le détail est dans
[Activer le chiffrement et ouvrir ses messages](./chiffrement-premiere-config.md#connecter-un-nouvel-appareil).

## Déconnecter un appareil

Cliquez sur **Déconnecter** à côté de l'appareil, puis confirmez. Il est retiré de votre compte et ses clés sont
effacées. Vous ne pouvez pas déconnecter votre seul appareil.

Vos clés de chiffrement sont renouvelées en même temps : l'appareil retiré ne pourra plus lire ce qu'on vous enverra ensuite.

- Synco affiche une **nouvelle clé de récupération** si vous en aviez une : l'ancienne ne fonctionne plus.
- Si vous avez un code PIN de récupération, Synco vous le demande pour le garder.
- Vos autres appareils vous demandent de vous déverrouiller à nouveau.

Appareil perdu ou volé ? Changez aussi votre mot de passe.

## Changer le verrou de cet appareil

La ligne **Se déverrouille avec** indique le verrou de l'appareil actuel, avec ses limites (**Ce qu'il ne protège
pas**). Dans un navigateur, **Changer de verrou** propose les autres verrous disponibles :

| Verrou | En bref |
|---|---|
| **Passkey** | La plus sûre, même en cas de vol : empreinte, visage ou code de l'appareil, essais limités par le matériel. |
| **Synco Extension** | Sans code, clés hors de la page : un clic sur **Autoriser** dans sa fenêtre, à chaque ouverture. |
| **Code PIN local** | Le moins protecteur : 4 chiffres gardés dans ce navigateur, jamais envoyés au serveur. |

Synco Extension n'est proposée que si elle est installée et répond. Sur l'application de bureau (trousseau du système)
et mobile (biométrie du téléphone), le verrou ne se change pas.

### Changer son code PIN local

Avec le code PIN local, **Changer le code PIN** demande le **Code actuel**, puis le **Nouveau code (4 chiffres)** deux
fois. Le code ne quitte jamais l'appareil. Après 10 erreurs, les clés de l'appareil sont effacées.

## Préparer les accès de secours

**Paramètres › Sécurité**, section **Si vous perdez vos appareils**, présente deux accès de secours.

### La clé de récupération

Son état est **Active** ou **Absente**. Elle ouvre vos messages sur un nouvel appareil si vous avez perdu les autres ;
sans elle, perdre tous vos appareils rend vos messages illisibles pour toujours.

- **Créer une clé** si vous n'en avez pas ;
- **Remplacer** pour en générer une nouvelle : l'ancienne ne fonctionne plus.

La clé n'est affichée qu'une fois : téléchargez-la ou notez-la, puis rangez-la en lieu sûr.

### Le code PIN de récupération

Un code à 4 chiffres, pour retrouver vos messages si vous n'avez plus ni appareil ni clé. Son état peut être
**Activé**, **Désactivé**, **Bloqué** (trop d'essais), **Injoignable** (le service de récupération ne répond pas) ou
**Non proposé** (pas disponible sur ce serveur).

Pour l'activer, cliquez sur **Activer**, cochez **Je veux quand même pouvoir retrouver mes messages avec un code.**,
puis choisissez le code. **Changer**, **Réactiver** et **Désactiver** apparaissent ensuite selon son état. Il accepte
10 essais au plus.

> **Attention :** un code à 4 chiffres protège moins bien que vos appareils ou votre clé de récupération. Activez-le
> seulement si vous risquez de perdre à la fois vos appareils et votre clé.

## Renouveler ses clés de chiffrement

Section **Avancé** de **Paramètres › Sécurité** : **Renouveler mes clés de chiffrement**. À utiliser si un appareil
perdu était déverrouillé : il ne pourra plus lire ce qu'on vous enverra ensuite. Votre historique reste lisible.

Si vous avez un code PIN de récupération, Synco vous demande de le saisir pour qu'il reste valable avec les nouvelles
clés. Sinon, choisissez **Ne pas le garder**.

Si la ligne s'appelle **Mettre à jour mon chiffrement**, une nouvelle version du chiffrement est proposée à votre compte.
Cliquez sur **Migrer** : voir [Passer au nouveau chiffrement](./nouveau-chiffrement.md).

## Vérifier l'empreinte de sa clé

**Paramètres › Sécurité** affiche aussi la **Preuve de chiffrement : empreinte de ma clé publique**. **Copier
l'empreinte** la copie.

Pour vérifier un échange avec quelqu'un, utilisez plutôt le **Code de sécurité** de votre conversation privée, identique
des deux côtés : voir
[Vérifier le code de sécurité](../02-communication/messages-prives.md#verifier-le-code-de-securite-d-une-conversation).

## Que sont les « Contacts à vérifier » ?

**Paramètres › Sécurité** liste sous **Contacts à vérifier** les personnes dont la clé a changé sans que Synco puisse le
confirmer. Rien ne leur est transmis tant que vous n'avez pas comparé leur code. Cliquez sur **Vérifier**, puis suivez
[La clé de mon correspondant a changé](../02-communication/messages-prives.md#la-cle-de-mon-correspondant-a-change).

## Repartir de zéro

**Paramètres › Sécurité**, **Zone de danger** : **Repartir de zéro** crée de nouvelles clés. Vous ne pourrez plus lire
vos anciens messages et vos autres appareils seront déconnectés. Pour confirmer, tapez `REINITIALISER`, puis saisissez
le code reçu par e-mail.

## Voir aussi

- [Activer le chiffrement et ouvrir ses messages](./chiffrement-premiere-config.md)
- [Passer au nouveau chiffrement](./nouveau-chiffrement.md)
- [Compte et connexion](./compte-et-connexion.md)
- [Sécurité : chiffrement multi-appareil](../securite/13-e2ee-v4-multi-appareil.md)
- [Sécurité : chiffrement post-quantique](../securite/15-e2ee-v5-post-quantique.md)
- [Sécurité : périmètre et limites](../securite/12-perimetre-limites-modele-de-menace.md)
