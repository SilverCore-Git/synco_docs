---
title: Le filigrane
description: Créer une copie filigranée d'une image ou d'un PDF (texte visible en diagonale et marque invisible), vérifier si un fichier reçu porte un filigrane Synco, et les limites du filigrane.
order: 6
group: Utiliser
audience: [membre]
module: files
keywords: [filigrane, watermark, confidentiel, marquer, tamponner, copie filigranée, vérifier un filigrane, inspecter, fuite, traçabilité, image, PDF]
updated: 2026-12-21
---

# Le filigrane

Le filigrane marque une copie d'une image ou d'un PDF avant de la diffuser, par exemple « CONFIDENTIEL - ONDINE
ÉNERGIE ». Il sert à rappeler la confidentialité d'un document et à reconnaître une copie qui circule : c'est une
mesure de traçabilité, pas une protection. Tout se fait sur votre appareil.

## Ajouter un filigrane

Réservé aux images et aux fichiers PDF.

1. Clic droit sur le fichier, puis **Ajouter un filigrane**.
2. Saisissez le **Texte du filigrane**. Il est proposé par défaut : « CONFIDENTIEL - » suivi du nom de
   l'organisation, en majuscules.
3. Cliquez sur **Créer la copie**.

Synco crée une copie dans le même dossier, nommée d'après l'original suivi de « - filigrané » (par exemple
`plan - filigrané.pdf`). Le fichier original n'est pas modifié. Il faut pouvoir déposer des fichiers dans ce
dossier.

La copie porte deux marques :

- **une marque visible** : le texte répété en diagonale sur toute l'image ou sur chaque page du PDF, en
  semi-transparence ;
- **une marque invisible**, ajoutée à la fin du fichier, que la vérification sait lire.

## Vérifier si un fichier porte un filigrane

1. Dans le gestionnaire de fichiers, cliquez sur **Outils de l'espace** (à droite de **Nouveau**), puis
   **Vérifier un filigrane**.
2. Dans la fenêtre **Inspecter un fichier externe**, déposez le fichier ou cliquez pour le choisir.

Le résultat s'affiche : **Filigrane Détecté**, avec le texte du filigrane, ou **Aucun Filigrane**. Le fichier est
analysé sur votre appareil, sans être envoyé.

## Ce que le filigrane ne fait pas

- Il ne s'applique ni aux documents bureautiques, ni aux vidéos, ni aux fichiers texte.
- Il n'empêche ni la copie, ni l'impression, ni la capture d'écran.
- La marque invisible ne survit pas à une modification du fichier : une image réenregistrée, recadrée ou
  convertie, ou un PDF réimprimé, la perd. La vérification ne détecte que cette marque, pas le texte visible.
- Il n'identifie pas la personne qui a diffusé la copie : il contient seulement le texte que vous avez saisi.
  Pour savoir qui a reçu quoi, mettez le nom du destinataire dans le texte.

## Voir aussi

- [Partager un fichier](./partager-un-fichier.md)
- [Parcourir et organiser](./parcourir-et-organiser.md)
- [Fichiers et stockage](../securite/05-fichiers-et-stockage.md) : le filigrane, côté sécurité
