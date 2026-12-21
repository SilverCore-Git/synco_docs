---
title: Stockage et liens de l'organisation
description: Pour les administrateurs - suivre le stockage de l'organisation (jauge, utilisation par space, liste des fichiers), la limite de stockage, et revoir ou révoquer les liens de téléchargement de l'organisation.
order: 8
group: Administrer
audience: [admin-org]
module: files
keywords: [stockage, quota, espace disque, limite de stockage, place, utilisation, gros fichiers, nettoyer, liens de partage, révoquer un lien, audit, Stockage & quotas]
updated: 2026-12-21
---

# Stockage et liens de l'organisation

Deux pages des paramètres de l'organisation servent à surveiller les fichiers : **Stockage** et **Liens de
partage**. Toutes deux sont réservées aux membres ayant la permission **Stockage & quotas**.

## Suivre l'utilisation du stockage

Ouvrez **Paramètres › Stockage** (page **Stockage & Utilisation**). Elle n'apparaît que si le module **Fichiers**
est activé.

- **Stockage total** : la jauge du stockage utilisé, face à la limite de l'organisation.
- **Détails par Espace de travail** : l'espace occupé par chaque space, avec un champ de recherche.
- **La liste des fichiers de l'organisation**, avec une recherche par nom, des filtres par type et par space
  (**Organisation** pour les fichiers hors space), et un tri (**Plus récents**, **Taille décroissante**, **Taille
  croissante**). Elle aide à repérer les plus gros fichiers.

Le bouton **Supprimer ce fichier** d'une ligne supprime le fichier après confirmation, si vos droits sur ce fichier
le permettent (voir [Droits et accès](./droits-et-acces.md)).

## La limite de stockage

La limite de stockage de l'organisation est fixée par l'administrateur de l'instance Synco ; elle peut aussi être
illimitée. Elle compte la taille de tous les fichiers, pièces jointes comprises, et celle des envois en cours.

Quand elle est atteinte, tout nouvel envoi est refusé (« Limite de stockage atteinte pour cette organisation. »),
dans les spaces comme dans les messages. Pour libérer de la place, supprimez des fichiers, ou demandez une limite
plus haute à l'administrateur de l'instance.

Indépendamment de la limite, un fichier pèse au plus 10 Go par défaut, réglage de l'instance.

## Revoir les liens de téléchargement

Ouvrez **Paramètres › Liens de partage**. La page liste les liens de téléchargement créés dans l'organisation :

- **Tous ceux que je gère** : les vôtres et ceux des membres dont le rôle est en dessous du vôtre ;
- **Les miens** : seulement les vôtres ;
- **Actifs seulement** (coché par défaut) masque les liens expirés, révoqués ou suspendus.

Chaque lien affiche son élément, son mode, son état, son auteur, son expiration et ses téléchargements, avec les
mêmes actions que dans la fenêtre d'un fichier : **Journal** et **Révoquer** notamment (voir
[Partager un fichier](./partager-un-fichier.md#gerer-les-liens-existants)).

## Voir aussi

- [Fichiers](./index.md)
- [Envoyer et télécharger](./envoyer-et-telecharger.md#limites-d-envoi)
- [Droits et accès](./droits-et-acces.md)
- [Fichiers et stockage](../securite/05-fichiers-et-stockage.md) : ce que voient les serveurs
