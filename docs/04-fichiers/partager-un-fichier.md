---
title: Partager un fichier
description: Trois façons de partager un fichier ou un dossier - le citer dans un message, le transférer dans un salon ou un message privé, ou créer un lien de téléchargement chiffré (comptes Synco choisis, mot de passe ou public) et le gérer.
order: 4
group: Utiliser
audience: [membre]
module: files
keywords: [partager, partage, lien, lien de téléchargement, lien de partage, envoyer à quelqu'un, externe, extérieur, mot de passe, public, expiration, révoquer, journal, téléchargements, destinataires, transférer, citer, référence, "&"]
updated: 2026-12-21
---

# Partager un fichier

Un fichier se partage de trois façons, selon le destinataire. Pour un membre qui a déjà accès au space, une
référence suffit. Pour quelqu'un d'autre, y compris hors de l'organisation, on crée un lien de téléchargement.

## Citer un fichier dans un message

Dans un salon ou un message privé, tapez `&` puis le début du nom du fichier, et choisissez-le dans la liste. Le
fichier s'affiche sous forme de carte cliquable (voir [Messages](../02-communication/messages.md#mentionner-citer-un-salon-une-tache-ou-un-fichier)).

Une référence n'est pas une copie : seuls ceux qui ont déjà accès au fichier peuvent l'ouvrir.

## Transférer un fichier ou un dossier

1. Clic droit sur le fichier ou le dossier, puis **Transférer**.
2. Cherchez la destination (« Rechercher un salon, un workspace ou une personne… ») : un salon texte de
   l'organisation, ou un membre pour un message privé.
3. Ajoutez un message si vous voulez, puis **Envoyer**.

Synco publie une référence au fichier dans la conversation choisie. Comme une citation, elle ne donne pas accès au
fichier à qui ne l'a pas déjà.

## Créer un lien de téléchargement

Le lien permet de télécharger un fichier, ou le contenu d'un dossier, depuis une page de téléchargement Synco. Il
est chiffré de bout en bout : sa clé est créée sur votre appareil et Synco ne la reçoit jamais.

1. Clic droit sur le fichier ou le dossier, puis **Lien de téléchargement**. La fenêtre **Liens de
   téléchargement** s'ouvre sur l'onglet **Nouveau lien**.
2. Choisissez **Qui peut télécharger ?** (voir ci-dessous).
3. Réglez **Expire dans** (1, 7, 30 ou 90 jours ; 7 par défaut) et, si vous le voulez, **Téléchargements
   maximum** (vide : **Illimité**).
4. Cliquez sur **Créer le lien**, puis sur **Copier** pour copier l'**Adresse du lien**.

![La fenêtre Liens de téléchargement, avec quatre repères numérotés](./captures/lien-de-telechargement-light.webp)
![La fenêtre Liens de téléchargement, avec quatre repères numérotés](./captures/lien-de-telechargement-dark.webp)

1. **Nouveau lien** et **Liens existants** : créer un lien, ou gérer ceux du fichier.
2. **Qui peut télécharger ?** : **Utilisateurs Synco**, **Mot de passe** ou **Public**.
3. **Expire dans** et **Téléchargements maximum**.
4. **Créer le lien**.

## Choisir qui peut télécharger

| Mode | Qui ouvre le lien | À savoir |
|---|---|---|
| **Utilisateurs Synco** | Les comptes choisis, connectés à Synco. Le plus sûr. | L'adresse ne contient aucun secret. Les destinataires sont prévenus et retrouvent le partage dans **Partagés avec moi**. |
| **Mot de passe** | Quiconque a le lien et le mot de passe. | Au moins 10 caractères. Le mot de passe n'est jamais envoyé à Synco : transmettez-le par un autre canal que l'adresse. |
| **Public** | Quiconque a le lien. | Ne publiez pas l'adresse. |

Pour **Utilisateurs Synco**, saisissez l'adresse e-mail exacte du compte Synco d'un destinataire, puis **Ajouter**
(ou Entrée) ; recommencez pour chacun, 50 au plus. Le destinataire peut être hors de votre organisation, mais il
doit avoir configuré son code PIN. À côté de son nom, l'empreinte de sa clé publique permet de vérifier, avec lui,
que c'est bien son compte.

## Qui peut créer un lien, et sur quoi ?

- Sur un fichier : son propriétaire, ou un membre dont le rôle est au-dessus de celui du propriétaire.
- Sur un dossier : même règle pour le dossier. Les fichiers du dossier qui appartiennent à quelqu'un dont le rôle
  est au-dessus du vôtre ne sont pas inclus ; la fenêtre le signale.
- Un lien de dossier contient au plus 500 fichiers.
- Une pièce jointe de message, de message privé ou de tâche ne se partage jamais par lien.
- Chacun a au plus 200 liens actifs à la fois.

## Gérer les liens existants

L'onglet **Liens existants** liste les liens du fichier ou du dossier : leur mode, leur état (**Actif**, **Limite
atteinte**, **Expiré**, **Révoqué** ou **Suspendu**), leur auteur, leur date d'expiration et le nombre de
téléchargements.

- **Copier le lien** : recopie l'adresse. Pour un lien public ou à mot de passe, ce bouton est réservé aux membres
  du space du fichier ; le mot de passe, lui, n'est jamais réaffiché.
- **Ajouter**, puis **Donner l'accès** : ajoute des destinataires à un lien **Utilisateurs Synco**. La croix à
  côté d'un nom lui retire l'accès (il en reste au moins un).
- **Mettre à jour** : un lien garde le contenu des fichiers au moment de sa création. Si un fichier a été modifié
  depuis, il n'est plus servi, et le lien l'indique. **Mettre à jour** le rend de nouveau téléchargeable.
- **Synchroniser le dossier** : pour un lien de dossier, ajoute aussi les fichiers déposés depuis dans le dossier,
  et retire ceux qui ne peuvent plus être partagés.
- **Journal** : chaque ouverture, chaque téléchargement, chaque accès refusé (mauvais lien ou mot de passe), avec
  la date.
- **Révoquer** : coupe le lien, après confirmation. Un lien révoqué ne se rouvre pas : créez-en un nouveau.

Après 100 tentatives avec un mauvais mot de passe, le lien est suspendu par précaution, et son auteur reçoit la
notification « Lien de téléchargement suspendu ». Un lien suspendu ne se réactive pas.

Les administrateurs retrouvent les liens de toute l'organisation dans **Paramètres › Liens de partage** (voir
[Stockage et liens de l'organisation](./stockage-et-liens.md)).

## Voir aussi

- [Recevoir un partage](./recevoir-un-partage.md)
- [Droits et accès](./droits-et-acces.md)
- [Le filigrane](./filigrane.md) : marquer une copie avant de la partager
