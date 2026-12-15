---
title: Tableaux dans les fichiers
description: Créer un tableau blanc .excalidraw dans les fichiers d'un space, l'ouvrir, le modifier à plusieurs en direct, droits nécessaires, enregistrement, conflits et limites.
order: 2
group: Utiliser
audience: [membre]
module: whiteboard
keywords: [tableau blanc partagé, excalidraw, .excalidraw, collaboration, en direct, temps réel, modifier à plusieurs, co-édition, lecture seule, nouveau tableau blanc, fichiers, Excalibro]
updated: 2026-12-15
---

# Tableaux dans les fichiers

Un tableau blanc peut aussi être un fichier `.excalidraw` rangé dans les fichiers d'un space, comme un document. Tous
les membres qui ont accès au dossier le voient, et ceux qui ont le droit de le modifier y travaillent ensemble, en
direct. Ces tableaux dépendent du module **Fichiers** : ils restent disponibles même si le module **Tableau blanc**
est désactivé.

## Créer un tableau blanc dans les fichiers

1. Ouvrez les fichiers du space, dans le dossier voulu.
2. Cliquez sur **Nouveau › Nouveau tableau blanc**, ou faites un clic droit dans une zone vide et choisissez
   **Nouveau tableau blanc**.
3. Dans **Créer un tableau blanc**, donnez-lui un nom, puis cliquez sur **Créer le tableau**.

Le fichier prend l'extension `.excalidraw` et s'ouvre dès sa création. Il faut pouvoir déposer des fichiers dans le
space (permission **Déposer des fichiers**).

## Ouvrir et modifier un tableau

Un clic sur un fichier `.excalidraw` l'ouvre dans la visionneuse de fichiers, avec l'éditeur de tableau blanc.

- Vous pouvez le modifier si vous l'avez créé, ou si vous avez dans ce space les permissions **Écrire** et
  **Déposer des fichiers**.
- Sinon, il s'ouvre en **Lecture seule** : l'étiquette le signale en haut de la visionneuse.
- Un tableau joint à un message, à un message privé ou à un ticket de support s'ouvre en lecture seule, sauf pour la
  personne qui l'a envoyé.

Seul, vous enregistrez vos modifications avec le bouton **Enregistrer**, qui apparaît dès que le tableau est modifié.

## Modifier un tableau à plusieurs, en direct

Quand plusieurs membres ouvrent le même tableau des fichiers d'un space ou d'un salon, ils travaillent ensemble en
direct : chacun voit les modifications et le curseur des autres au fur et à mesure. L'étiquette **En direct · n**
indique le nombre de personnes présentes, vous compris.

- L'enregistrement est automatique : un seul des postes connectés enregistre le tableau, toutes les 15 secondes s'il
  a changé, et au moment où il quitte la session. Le survol de **En direct** indique si c'est votre poste qui
  enregistre.
- Une session réunit jusqu'à 100 personnes sur un même tableau.
- Tout ce qui passe entre les participants est chiffré de bout en bout. La clé de la session change quand un membre
  perd l'accès au fichier : il est exclu de la session en cours.

## Le tableau a été modifié entre-temps

Si le fichier a été enregistré ailleurs pendant que vous le modifiiez seul, Synco affiche **Tableau modifié
entre-temps**. En session à plusieurs, Synco fusionne d'abord automatiquement la version enregistrée par un autre
participant ; cette fenêtre n'apparaît que si la fusion échoue.

- **Recharger le tableau** affiche la dernière version et abandonne vos modifications.
- **Continuer sans enregistrer** garde votre version à l'écran, sans l'enregistrer. Pour ne pas la perdre, exportez-la
  d'abord depuis le menu du tableau.

## Limites

- 20 Mo au plus par tableau ; les images collées y sont stockées, et une image ne peut pas dépasser 4 Mo. Au-delà,
  Synco refuse d'enregistrer et demande de retirer des images.
- Pas de collaboration en direct sur un tableau joint à un message privé ou à un ticket de support.
- Le tableau compte dans le stockage de l'organisation, comme tout fichier.

## Voir aussi

- [Tableau blanc](./index.md)
- [Tableaux personnels](./tableaux-personnels.md)
- [Spaces et catégories](../02-communication/espaces-et-categories.md)
