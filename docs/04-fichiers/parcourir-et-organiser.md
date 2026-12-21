---
title: Parcourir et organiser
description: Naviguer dans les fichiers d'un space, chercher un fichier, créer et renommer des dossiers, déplacer par glisser-déposer, sélectionner plusieurs éléments, voir les infos d'un fichier et supprimer.
order: 1
group: Utiliser
audience: [membre]
module: files
keywords: [parcourir, naviguer, dossier, créer un dossier, nouveau dossier, couleur, renommer, déplacer, glisser-déposer, ranger, chercher, rechercher, sélectionner, sélection multiple, Ctrl+A, supprimer, infos, propriétés, Racine, fil d'Ariane, clic droit]
updated: 2026-12-21
---

# Parcourir et organiser

Le gestionnaire de fichiers d'un space s'ouvre par **Fichiers**, dans la barre des salons. On y range les fichiers
en dossiers, on les cherche, on les déplace et on les supprime. Disponible quand le module **Fichiers** est activé,
pour les membres du space.

![Le gestionnaire de fichiers d'un space, avec cinq repères numérotés](./captures/fichiers-light.webp)
![Le gestionnaire de fichiers d'un space, avec cinq repères numérotés](./captures/fichiers-dark.webp)

1. **Le fil d'Ariane** : **Racine**, puis chaque dossier jusqu'au dossier ouvert. Cliquez sur un niveau pour y
   revenir.
2. **La recherche** : « Rechercher un fichier ou un dossier... ».
3. **Nouveau** : importer des fichiers, créer un dossier, un fichier texte ou un tableau blanc.
4. **Un dossier** : cliquez sur son nom pour l'ouvrir, sur son icône pour régler son nom et sa couleur.
5. **Un fichier** : cliquez dessus pour l'ouvrir ; clic droit pour ses actions.

## Naviguer dans les dossiers

- Cliquez sur un dossier pour l'ouvrir.
- Les boutons à gauche de **Nouveau** : **Précédent**, **Suivant**, **Remonter d'un niveau** et **Recharger le
  dossier**.
- Un dossier vide affiche « Ce dossier est vide ».

Un clic droit sur une zone vide propose **Nouveau dossier**, **Nouveau fichier**, **Nouveau tableau blanc**,
**Ajouter des fichiers** et, si le module Synco AI est activé, **Ouvrir Synco AI dans ce dossier**.

## Chercher un fichier

Tapez dans « Rechercher un fichier ou un dossier... ». La recherche porte sur les noms, sans tenir compte des
majuscules :

- **les fichiers** du dossier ouvert et de tous ses sous-dossiers (ceux de tout le space depuis **Racine**) ;
- **les dossiers** du dossier ouvert seulement, pas ceux des sous-dossiers.

Un fichier trouvé dans un sous-dossier porte un bouton **Ouvrir le dossier parent**. La croix **Effacer la
recherche** vide le champ.

## Créer et régler un dossier

1. Cliquez sur **Nouveau**, puis **Nouveau dossier**.
2. Saisissez son nom, puis validez.

Pour renommer un dossier ou changer sa couleur, cliquez sur son icône, ou faites un clic droit puis **Renommer** :
la fenêtre **Paramètres du dossier** s'ouvre. **Enregistrer les modifications** valide.

Créer un dossier demande la permission **Déposer des fichiers**. Le créateur d'un dossier peut le renommer ; pour
les dossiers des autres, il faut **Organiser les fichiers** (voir [Droits et accès](./droits-et-acces.md)).

## Renommer un fichier

Clic droit sur le fichier, puis **Renommer**. Seul le propriétaire du fichier, la personne qui l'a déposé, peut le
renommer : pour un autre, Synco refuse l'enregistrement.

## Déplacer des fichiers et des dossiers

Glissez un fichier ou un dossier sur un autre dossier. Pour le remonter d'un niveau, déposez-le sur le bouton
**Remonter d'un niveau** (« Déposer ici pour remonter d'un niveau ») ou sur un niveau du fil d'Ariane. Une sélection
se déplace d'un bloc.

Chacun déplace librement ce qu'il a déposé ou créé. Déplacer les éléments des autres demande la permission
**Organiser les fichiers**. On ne déplace pas un fichier vers un autre space.

## Sélectionner plusieurs éléments

- **Ctrl+clic** (Cmd+clic sur macOS) ajoute ou retire un élément de la sélection ;
- **Maj+clic** sélectionne une plage ;
- clic droit, puis **Sélectionner** ;
- **Ctrl+A** sélectionne tout le dossier.

La barre de sélection affiche le nombre d'éléments, avec **Tout**, **Télécharger** (en `.zip`), **Supprimer** et
**Tout désélectionner**.

## Les actions d'un fichier

Un clic droit sur un fichier propose, selon vos droits :

| Action | Effet |
|---|---|
| **Sélectionner** | Commence une sélection multiple. |
| **Renommer** | Change le nom du fichier (son propriétaire seulement). |
| **Voir les infos** | Nom, type, taille, date de création, chiffrement (**De bout en bout**) et emplacement. |
| **Gérer les accès** | Règle qui voit ou modifie ce fichier (son propriétaire). Voir [Droits et accès](./droits-et-acces.md). |
| **Lien de téléchargement** | Crée un lien pour le télécharger. Voir [Partager un fichier](./partager-un-fichier.md). |
| **Ajouter un filigrane** | Images et PDF. Voir [Le filigrane](./filigrane.md). |
| **Voir le message** | Pour une pièce jointe : ouvre le message qui la contient. |
| **Transférer** | Envoie le fichier dans un salon ou un message privé. |
| **Demander à Synco AI** | Si le module Synco AI est activé. |
| **Supprimer** | Supprime le fichier, après confirmation. |

Un dossier propose **Sélectionner**, **Télécharger (.zip)**, **Renommer**, **Gérer les accès**, **Lien de
téléchargement**, **Transférer** et **Supprimer**. Une petite icône signale un fichier ou un dossier qui a des
**Permissions spécifiques**.

## Supprimer

Clic droit, puis **Supprimer**, ou **Supprimer** dans la barre de sélection, puis confirmez. Vous pouvez aussi
glisser un élément, ou une sélection, sur la corbeille qui apparaît en bas à droite pendant le glisser : Synco
demande alors confirmation. Supprimer un dossier
supprime aussi ses fichiers et ses sous-dossiers. Il n'y a pas de corbeille : la suppression est définitive.

- Un fichier : son propriétaire, ou un membre ayant **Supprimer les fichiers des autres**.
- Un dossier : seulement un membre ayant **Supprimer les fichiers des autres** dans le space, même pour un dossier
  qu'il a créé. Le rôle **MEMBER** ne l'a pas par défaut.

## Voir aussi

- [Envoyer et télécharger](./envoyer-et-telecharger.md)
- [Ouvrir et modifier un fichier](./apercu-et-edition.md)
- [Droits et accès](./droits-et-acces.md)
