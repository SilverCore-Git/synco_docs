---
title: Stockage
description: Paramètres › Stockage - la place utilisée par l'organisation face à sa limite, la répartition par space, et la liste de tous les fichiers pour faire le ménage.
order: 10
group: Fichiers
audience: [admin-org]
module: admin
keywords: [stockage, quota, espace disque, place, plein, limite de stockage, forfait, gros fichiers, nettoyer, libérer de la place, utilisation, Stockage & quotas]
updated: 2026-12-22
---

# Stockage

La page **Paramètres › Stockage** montre la place que prennent les fichiers de l'organisation, et liste tous ses
fichiers pour faire le ménage. Réservée aux membres ayant la permission **Stockage & quotas** ; elle n'apparaît que
si le module **Fichiers** est activé.

![La page Stockage, avec trois repères numérotés](./captures/stockage-light.webp)
![La page Stockage, avec trois repères numérotés](./captures/stockage-dark.webp)

1. **L'utilisation** : la place prise, sur la limite du forfait, et ce qui reste libre.
2. **La répartition par space**.
3. **Les fichiers de l'organisation**, avec recherche, filtres et tri.

## Lire l'utilisation

En haut de la page, la jauge **Utilisation** donne la place prise, la limite du forfait et la place libre (ou
**Plein**). Une barre colorée la répartit entre les spaces.

- Quand la limite est proche, la page prévient que les envois seront refusés une fois plein ; une fois pleine, les
  nouveaux fichiers sont refusés, dans les spaces comme en pièce jointe des messages.
- Un forfait sans limite affiche **Forfait sans limite de stockage**.
- **Voir les plus gros fichiers** trie la liste des fichiers par taille ; **Voir l'évolution dans Statistiques**
  ouvre les [statistiques des fichiers](./statistiques.md).

La limite compte tous les fichiers de l'organisation, pièces jointes comprises, et les envois en cours. Un fichier
pèse au plus 10 Go par défaut, réglage de l'instance.

> **Attention :** **Changer de forfait**, pour augmenter la limite, n'est pas encore disponible : le bouton est
> réservé au propriétaire et marqué **Bientôt disponible**. En attendant, demandez une limite plus haute à
> l'administrateur de l'instance Synco.

## La répartition par space

La liste des spaces donne la place prise par chacun, avec **Rechercher un espace**. Cliquez sur un space pour
n'afficher que ses fichiers dans la liste ci-dessous.

## Trouver et supprimer des fichiers

La liste **Fichiers** contient tous les fichiers de l'organisation, avec leur emplacement : leur space, ou **Message
privé** pour une pièce jointe de message privé.

- **Rechercher un fichier** par son nom ;
- filtrer par type (**Images**, **Vidéos**, **Audio**, **PDF**, **Archives**, **Texte**, **Autres**) et par space ;
- trier : **Plus récents**, **Plus gros**, **Plus petits**.

Le bouton **Supprimer ce fichier** d'une ligne supprime le fichier, après confirmation : il disparaît pour tout le
monde, partout où il est partagé, et libère sa taille. Une pièce jointe de message privé ne peut être supprimée que
par son auteur.

> **Attention :** il n'y a pas de corbeille. Un fichier supprimé ici l'est définitivement.

## Voir aussi

- [Liens de partage](./liens-de-partage.md)
- [Envoyer et télécharger](../04-fichiers/envoyer-et-telecharger.md#limites-d-envoi)
- [Statistiques](./statistiques.md)
