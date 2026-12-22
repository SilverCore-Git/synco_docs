---
title: Tags, filtres et recherche
description: Les tags de tâches communs à l'organisation (créer, renommer, supprimer), filtrer un tableau par space, membre ou tag, et chercher une tâche par mots ou par expression régulière.
order: 4
group: Utiliser
audience: [membre]
module: todo
keywords: [tag, étiquette, label, catégorie, couleur, filtrer, filtre, trier, chercher, rechercher, recherche, expression régulière, regex, membre, assigné, Personnel, Tous mes espaces, Réinitialiser les filtres]
updated: 2026-12-22
---

# Tags, filtres et recherche

Les tags classent les tâches par thème (« Urgent », « Client »…). Ils sont communs à toute l'organisation : un tag
créé dans un space sert dans tous les autres. Les filtres et la barre de recherche réduisent un tableau aux
tâches qui vous intéressent. Disponible quand le module **Tâches** est activé.

## Créer un tag

Tout membre de l'organisation peut créer un tag, depuis n'importe quelle liste de tags : le champ **Tags** du
formulaire de création, **Ajouter un tag** dans le panneau d'une tâche, ou le filtre **Tags** d'un tableau.

1. Cliquez sur **Nouveau tag**.
2. Saisissez un nom (40 caractères au plus).
3. Choisissez une couleur parmi les pastilles, ou réglez-la librement avec la roue des couleurs.
4. Cliquez sur **Créer**.

Deux tags ne peuvent pas porter le même nom dans une organisation : Synco répond « Un tag avec ce nom existe
déjà. ». Une tâche peut porter jusqu'à 20 tags. Sur une carte, les trois premiers s'affichent, puis **+N**.

## Renommer ou supprimer un tag

Dans une liste de tags, les boutons **Renommer** et **Supprimer** n'apparaissent qu'à côté des tags que vous avez
créés. **Renommer** permet aussi de changer la couleur. **Supprimer** demande une confirmation.

Supprimer un tag le retire de toutes les tâches qui le portaient, dans toute l'organisation. Les tâches, elles,
restent.

> **Attention :** les noms et couleurs des tags sont stockés en clair sur le serveur, sans chiffrement au repos.
> N'y mettez pas d'information sensible. Voir
> [Tâches, agenda et calendrier](../securite/09-taches-agenda-calendrier.md).

## Filtrer le tableau Mes Tâches

Deux filtres, au-dessus du tableau **Mes Tâches** :

- **Tous mes espaces** : choisissez **Personnel** pour ne voir que vos tâches perso, ou un space. La liste ne
  propose que les spaces où vous avez des tâches.
- **Tags** : cochez un ou plusieurs tags ; le bouton affiche alors leur nombre (**1 tag**, **2 tags**). Une tâche
  s'affiche si elle porte au moins l'un d'eux. **Rechercher un tag...** filtre la liste, **Tout désélectionner**
  retire les tags choisis.

**Réinitialiser les filtres** efface les filtres et la recherche d'un coup. La jauge de progression suit les
filtres.

## Filtrer le tableau d'un space

Dans le tableau d'un space, le premier filtre porte sur les assignés. Fermé, il affiche **Toutes** tant
qu'aucun membre n'est choisi. Ses choix :

- **Toutes les tâches** : aucune restriction ;
- **Mes tâches** : les tâches qui vous sont assignées ;
- un membre : cherchez-le dans **Rechercher un membre...**, puis choisissez-le pour voir les tâches qui lui sont
  assignées.

Le filtre **Tags** et **Réinitialiser les filtres** fonctionnent comme dans **Mes Tâches**.

![Le tableau d'un space filtré sur le tag Sécurité, liste des tags ouverte, avec cinq repères numérotés](./captures/filtres-et-tags-light.webp)
![Le tableau d'un space filtré sur le tag Sécurité, liste des tags ouverte, avec cinq repères numérotés](./captures/filtres-et-tags-dark.webp)

Repères du tableau d'un space :

1. **Rechercher une tâche…** cherche dans le tableau ; le bouton **.\*** à droite passe en expression régulière.
2. **Toutes** : le filtre des assignés (**Toutes les tâches**, **Mes tâches** ou un membre).
3. La liste du filtre **Tags** : cochez un tag pour filtrer, cherchez-en un dans **Rechercher un tag...**, créez-en
   un avec **Nouveau tag**. **Tout désélectionner** retire les tags cochés.
4. **Renommer** (crayon) et **Supprimer** (corbeille), seulement à côté des tags que vous avez créés.
5. **Réinitialiser les filtres** efface les filtres et la recherche. Le bouton n'apparaît que si un filtre ou une
   recherche est actif.

## Les filtres sont-ils mémorisés ?

Oui, sur l'appareil : en revenant sur un tableau, vous retrouvez ses filtres. **Mes Tâches** et chaque space ont
leurs propres filtres. Ils ne suivent pas votre compte sur un autre appareil.

La recherche, elle, n'est pas mémorisée : elle se vide quand vous quittez le tableau.

## Chercher une tâche

Tapez dans **Rechercher une tâche…**, au-dessus du tableau ou des archives. La recherche porte sur le titre, la
description, les tags, les noms des assignés et le nom du space.

- **Par mots** (par défaut) : majuscules et accents ne comptent pas, et une tâche s'affiche seulement si elle
  contient tous les mots tapés, dans n'importe quel ordre.
- **Par expression régulière** : cliquez sur le bouton **.\*** à droite du champ. Les majuscules ne comptent pas.
  Tant que l'expression est invalide, le champ le signale et le tableau reste entier.

La croix **Effacer la recherche** vide le champ.

## Voir aussi

- [Les tableaux de tâches](./tableaux-des-taches.md)
- [Archiver et supprimer](./archives.md)
- [Droits sur les tâches](./droits-et-permissions.md)
