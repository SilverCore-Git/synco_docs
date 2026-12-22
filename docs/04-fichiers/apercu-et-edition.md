---
title: Ouvrir et modifier un fichier
description: La visionneuse de fichiers (images, PDF, vidéos, sons, textes, Markdown, tableaux blancs), créer un fichier texte, le modifier dans l'éditeur et l'enregistrer, et qui peut le faire.
order: 3
group: Utiliser
audience: [membre]
module: files
keywords: [ouvrir, aperçu, prévisualiser, visionneuse, lire un PDF, image, vidéo, audio, texte, Markdown, code, éditeur, modifier, éditer, enregistrer, Ctrl+S, nouveau fichier, créer un fichier, txt, md, csv, json, Word, Excel, PowerPoint, lecture seule]
updated: 2026-12-22
---

# Ouvrir et modifier un fichier

Cliquer sur un fichier l'ouvre dans la visionneuse, une fenêtre par-dessus la page. Le fichier est déchiffré sur
votre appareil pour l'affichage. Les fichiers texte et les tableaux blancs s'y modifient ; les autres se
consultent ou se téléchargent.

## Ce que la visionneuse affiche

| Type de fichier | Affichage |
|---|---|
| Images | L'image |
| PDF | Le document, dans le lecteur PDF du navigateur |
| Vidéos, sons | Un lecteur |
| Fichiers texte (texte brut, CSV, JSON, XML, code…) | L'éditeur, avec la coloration du langage |
| Markdown (`.md`) | **Aperçu** mis en forme, ou **Édition** |
| Tableaux blancs (`.excalidraw`) | Le tableau, modifiable à plusieurs en direct (voir [Tableaux dans les fichiers](../07-tableau-blanc/tableaux-dans-les-fichiers.md)) |
| Autres (Word, Excel, PowerPoint, archives…) | « L'aperçu n'est pas disponible pour ce type de fichier. » |

En haut de la visionneuse : **Ouvrir le dossier parent**, **Télécharger** et **Supprimer**. En bas : le type du
fichier et sa taille.

> **Attention :** **Supprimer**, dans la visionneuse, supprime le fichier lui-même, après confirmation. Ouvert depuis
> une tâche, un fichier lié disparaît donc aussi du space.

## Créer un fichier texte

1. Cliquez sur **Nouveau**, puis **Nouveau fichier**.
2. Saisissez un nom, puis choisissez un format :
   - **Texte** : texte brut (`.txt`), Markdown (`.md`), journal (`.log`) ;
   - **Données** : CSV, JSON, XML, YAML, INI, SQL ;
   - **Web** : HTML, CSS, SCSS, JavaScript, TypeScript, Vue ;
   - **Code** : Python, Shell, Java, C, C++, C#, PHP, Go, Rust, Ruby.
3. Cliquez sur **Créer le fichier**.

Le fichier, vide, apparaît dans le dossier : cliquez dessus pour l'ouvrir dans l'éditeur. **Nouveau tableau blanc**
crée de la même façon un fichier `.excalidraw`, qui s'ouvre aussitôt.

## Modifier et enregistrer un fichier texte

Tapez dans l'éditeur. Dès la première modification, le bouton **Enregistrer** apparaît ; **Ctrl+S** (Cmd+S sur
macOS) enregistre aussi. Synco confirme par « Fichier enregistré avec succès ».

Le fichier est chiffré de nouveau sur votre appareil, puis envoyé ; il garde son nom, sa place et ses liens. Pour un
fichier Markdown, passez sur **Édition** pour le modifier, puis sur **Aperçu** pour voir le rendu.

![La visionneuse sur un fichier Markdown en cours de modification, avec cinq repères numérotés](./captures/modifier-un-fichier-texte-light.webp)
![La visionneuse sur un fichier Markdown en cours de modification, avec cinq repères numérotés](./captures/modifier-un-fichier-texte-dark.webp)

1. Le nom du fichier ouvert.
2. **Aperçu** et **Édition**, pour un fichier Markdown seulement.
3. **Enregistrer**, qui apparaît dès la première modification.
4. **Télécharger** et **Supprimer**.
5. L'éditeur, avec la coloration du langage.

Si vous fermez la visionneuse avec des modifications non enregistrées, Synco demande confirmation
(**Modifications non enregistrées**) : **Annuler** pour revenir au fichier, **Fermer sans enregistrer** pour
abandonner.

> **Attention :** deux personnes qui modifient le même fichier texte en même temps ne se voient pas. La dernière à
> enregistrer remplace la version de l'autre, sans avertissement. Seuls les tableaux blancs se modifient à
> plusieurs en direct.

## Qui peut modifier un fichier ?

- Le propriétaire du fichier, c'est-à-dire la personne qui l'a déposé ou créé ;
- tout membre qui a, sur ce fichier, les permissions **Écrire** et **Déposer des fichiers** (ou l'accès
  **Modifier** réglé dans **Gérer les accès**) ;
- pour une pièce jointe de message, seulement son auteur.

L'éditeur s'ouvre pour tous ceux qui voient le fichier : sans ces droits, c'est l'enregistrement qui est refusé.
Pour un tableau blanc, la visionneuse affiche **Lecture seule**. Voir [Droits et accès](./droits-et-acces.md).

## Voir aussi

- [Parcourir et organiser](./parcourir-et-organiser.md)
- [Tableaux dans les fichiers](../07-tableau-blanc/tableaux-dans-les-fichiers.md)
- [Le filigrane](./filigrane.md)
