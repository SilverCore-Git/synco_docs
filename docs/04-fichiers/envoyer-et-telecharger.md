---
title: Envoyer et télécharger
description: Déposer des fichiers dans un space (bouton ou glisser-déposer), limites de taille et de stockage, suivre les transferts, télécharger un fichier, un dossier ou une sélection en .zip.
order: 2
group: Utiliser
audience: [membre]
module: files
keywords: [envoyer, déposer, importer, uploader, upload, ajouter des fichiers, glisser-déposer, télécharger, download, zip, archive, dossier zip, transferts, progression, annuler un envoi, taille maximale, 10 Go, limite de stockage, quota]
updated: 2026-12-21
---

# Envoyer et télécharger

Les fichiers sont chiffrés sur votre appareil avant l'envoi, et déchiffrés sur votre appareil au téléchargement :
le serveur ne reçoit et ne renvoie que des données chiffrées. Pour déposer des fichiers dans un space, il faut la
permission **Déposer des fichiers** (voir [Droits et accès](./droits-et-acces.md)).

## Déposer des fichiers

- Cliquez sur **Nouveau**, puis **Importer des fichiers**, et choisissez un ou plusieurs fichiers ;
- ou faites un clic droit sur une zone vide, puis **Ajouter des fichiers** ;
- ou glissez des fichiers depuis votre ordinateur sur la page : ils vont dans le dossier ouvert. Lâchés sur un
  dossier, sur un niveau du fil d'Ariane ou sur le bouton **Remonter d'un niveau**, ils vont dans ce dossier.

Les dossiers ne se déposent pas : Synco répond « Les dossiers ne peuvent pas être déposés, seulement des
fichiers ». Créez le dossier dans Synco, puis déposez-y ses fichiers.

## Limites d'envoi

| Limite | Valeur | Message |
|---|---|---|
| Taille d'un fichier | 10 Go par défaut, réglable par l'administrateur de l'instance | « Un ou plusieurs fichiers dépassent la limite de 10 Go » |
| Stockage de l'organisation | Fixé par l'administrateur de l'instance, ou illimité | « Limite de stockage atteinte pour cette organisation. » |
| Envois ouverts en même temps | 16 par personne | « Trop d'envois simultanés, patientez. » |

Un envoi réserve sa place dans le stockage dès qu'il commence. L'utilisation du stockage se consulte dans
**Paramètres › Stockage** (voir [Stockage et liens de l'organisation](./stockage-et-liens.md)).

## Suivre les transferts

Les envois et les téléchargements s'affichent dans le panneau **Transferts**, en bas à droite de l'écran. Il reste
visible quand vous changez de page.

- L'en-tête résume l'activité : « 2 envois et 1 téléchargement en cours », puis « Transferts terminés » ou
  « 1 transfert en échec ».
- Chaque fichier indique sa progression, sa vitesse et le temps restant, puis **En attente…**,
  **Finalisation…**, **Envoyé**, **Téléchargé**, **Annulé** ou la cause de l'échec.
- **Annuler** arrête un transfert ; **Réduire** replie le panneau.

Trois fichiers au plus sont transférés en même temps dans chaque sens ; les suivants attendent leur tour.

## Télécharger un fichier

Cliquez sur le bouton de téléchargement de la carte du fichier, ou ouvrez le fichier puis **Télécharger**. Le fichier
est déchiffré sur votre appareil, puis enregistré.

## Télécharger un dossier ou une sélection

- Un dossier : son bouton **Télécharger le dossier (.zip)**, ou clic droit puis **Télécharger (.zip)**. L'archive
  garde les sous-dossiers, même vides.
- Plusieurs éléments : sélectionnez-les, puis **Télécharger** dans la barre de sélection (voir
  [Parcourir et organiser](./parcourir-et-organiser.md#selectionner-plusieurs-elements)).

La page affiche « Préparation de l'archive... », puis « Compression... ». Synco annonce ensuite « Archive prête »
avec le nombre de fichiers, et signale ceux qui n'ont pas pu y être ajoutés.

## Voir aussi

- [Parcourir et organiser](./parcourir-et-organiser.md)
- [Partager un fichier](./partager-un-fichier.md)
- [Messages](../02-communication/messages.md#joindre-des-fichiers) : joindre un fichier à un message
