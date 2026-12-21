---
title: Fichiers
description: Le module Fichiers de Synco - un gestionnaire de fichiers chiffrés de bout en bout dans chaque space, où se rangent aussi les pièces jointes des salons et des tâches, activation et ce que le module ne fait pas.
order: 0
group: Utiliser
audience: [membre, admin-org]
module: files
keywords: [fichiers, documents, stockage, drive, gestionnaire de fichiers, dossiers, pièces jointes, partage, chiffrement, module, cloud]
updated: 2026-12-21
---

# Fichiers

Chaque space a son gestionnaire de fichiers : des dossiers, des documents, des images, des tableaux blancs. Tous
les fichiers sont chiffrés de bout en bout : ils sont chiffrés sur votre appareil avant l'envoi, et seuls les
membres qui y ont accès peuvent les lire. Le module s'active par organisation.

## Où sont les fichiers ?

Ouvrez un space, puis **Fichiers** dans la barre des salons. Vous y trouvez :

- **les fichiers et dossiers déposés dans le space** ;
- **les pièces jointes des salons du space**, rangées automatiquement dans un dossier par salon (`#nom-du-salon`),
  puis un sous-dossier par jour (`AAAA-MM-JJ`) ;
- **les pièces jointes des tâches du space**, dans le dossier **Tâches**, puis un sous-dossier au titre de chaque
  tâche (voir [Le détail d'une tâche](../05-taches/detail-d-une-tache.md#joindre-ou-lier-des-fichiers)).

Les pièces jointes des messages privés ne sont dans aucun space : on les retrouve dans la conversation.

## Activer ou désactiver le module

Le module **Fichiers** s'active par organisation. Réservé aux membres ayant la permission **Paramètres généraux**.

1. Ouvrez **Paramètres › Paramètres généraux**.
2. Dans **Modules & Fonctionnalités**, cliquez sur la carte **Fichiers**.
3. Enregistrez.

Quand le module est désactivé :

- l'entrée **Fichiers** des spaces et la page **Paramètres › Stockage** disparaissent ;
- on ne peut plus créer ni gérer de lien de téléchargement ; les liens déjà créés restent utilisables par leurs
  destinataires jusqu'à leur expiration, et ne peuvent plus être révoqués tant que le module est désactivé ;
- les pièces jointes des messages restent possibles ;
- les fichiers ne sont pas supprimés.

Si la carte est grisée avec un cadenas, la fonction n'est pas incluse dans votre organisation : seul
l'administrateur de l'instance Synco peut l'ajouter. Sans elle, aucun fichier ne peut être envoyé, pas même en
pièce jointe d'un message.

## Ce que le module Fichiers ne fait pas

- **Pas d'édition des documents bureautiques dans Synco.** Les fichiers Word, Excel ou PowerPoint se téléchargent
  et s'ouvrent sur votre appareil : les modifier en ligne exigerait de les déchiffrer sur un serveur. Seuls les
  fichiers texte et les tableaux blancs se modifient dans Synco.
- **Pas de corbeille.** Un fichier supprimé l'est définitivement.
- **Pas d'historique des versions.** Enregistrer un fichier remplace son contenu.
- **Pas de dépôt de dossier** depuis l'ordinateur : seulement des fichiers.
- **Pas de déplacement d'un space à un autre.** Pour cela, téléchargez puis déposez de nouveau.
- Les serveurs ne lisent pas le contenu des fichiers. Ils connaissent en revanche leur nom (chiffré au repos), leur
  taille, leur type, leur propriétaire et leur emplacement. Le détail est dans
  [Fichiers et stockage](../securite/05-fichiers-et-stockage.md).

## Chapitres

- [Parcourir et organiser](./parcourir-et-organiser.md) : naviguer, chercher, créer des dossiers, renommer,
  déplacer, sélectionner, supprimer.
- [Envoyer et télécharger](./envoyer-et-telecharger.md) : déposer des fichiers, le panneau des transferts,
  télécharger un fichier ou un dossier en `.zip`.
- [Ouvrir et modifier un fichier](./apercu-et-edition.md) : la visionneuse, créer et modifier un fichier texte.
- [Partager un fichier](./partager-un-fichier.md) : le citer dans un message, le transférer, créer un lien de
  téléchargement.
- [Recevoir un partage](./recevoir-un-partage.md) : **Partagés avec moi** et la page de téléchargement.
- [Le filigrane](./filigrane.md) : marquer une image ou un PDF, vérifier un fichier.
- [Droits et accès](./droits-et-acces.md) : les permissions Fichiers, **Gérer les accès** d'un fichier ou d'un
  dossier.
- [Stockage et liens de l'organisation](./stockage-et-liens.md) : quota, utilisation par space, liens de
  partage de l'organisation.

## Voir aussi

- [Tableaux dans les fichiers](../07-tableau-blanc/tableaux-dans-les-fichiers.md)
- [Messages](../02-communication/messages.md#joindre-des-fichiers)
