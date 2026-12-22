---
title: Liens de partage
description: Paramètres › Liens de partage - les liens de téléchargement qui donnent accès à des fichiers de l'organisation, par type et par état, leur journal, et les prolonger, les mettre à jour ou les révoquer.
order: 11
group: Fichiers
audience: [admin-org]
module: admin
keywords: [liens de partage, liens de téléchargement, lien public, mot de passe, révoquer, prolonger, journal, audit, fuite, fichiers partagés, suspendu, Stockage & quotas]
updated: 2026-12-22
---

# Liens de partage

La page **Paramètres › Liens de partage** rassemble les liens de téléchargement qui donnent accès à des fichiers de
l'organisation. Elle sert à surveiller ce qui sort, et à couper un lien si besoin. Réservée aux membres ayant la
permission **Stockage & quotas** ; elle n'apparaît que si le module **Fichiers** est activé.

Vous y voyez vos liens et ceux des membres dont le rôle est en dessous du vôtre. La création d'un lien se fait depuis
le fichier lui-même (voir [Partager un fichier](../04-fichiers/partager-un-fichier.md)).

![La page Liens de partage, avec trois repères numérotés](./captures/liens-de-partage-light.webp)
![La page Liens de partage, avec trois repères numérotés](./captures/liens-de-partage-dark.webp)

1. **Le résumé** : combien de liens donnent accès à des fichiers en ce moment, dont combien sont publics. Juste
   dessous, un encart signale les liens suspendus.
2. **Les onglets** par type et par état, la recherche et les filtres.
3. **Un lien** : son fichier, son type, ses destinataires, ses téléchargements et son expiration.

## Lire la liste des liens

Les onglets trient les liens : **Actifs**, **Publics**, **Mot de passe**, **Utilisateurs Synco** et **Terminés**
(expirés, révoqués ou suspendus), chacun avec son nombre.

- **Rechercher un fichier** par son nom ;
- filtrer par space, ou par membre (**Un membre**) ;
- trier : **Expire bientôt d'abord** ou **Plus récents d'abord**.

Un fichier modifié depuis la création du lien est signalé sur la ligne (« 1 à mettre à jour »). Chaque ligne indique
le **Fichier**, l'**Accès** (le type de lien et, pour **Utilisateurs Synco**, les
destinataires), les **Téléchargements** et la date d'expiration, ou l'état pour un lien terminé : **Actif**,
**Limite atteinte**, **Expiré**, **Révoqué** ou **Suspendu**. Un fichier situé dans un space dont vous n'êtes pas
membre s'affiche sans son nom (« Fichier d'un espace fermé »).

En haut de la page, un lien suspendu après trop d'essais de mot de passe est signalé, avec **Journal** et
**Révoquer**.

## Agir sur un lien

Le menu d'une ligne propose, selon le lien :

- **Copier le lien** : réservé aux membres du space du fichier ;
- **Mettre à jour**, ou **Synchroniser le dossier** pour un dossier : rend de nouveau téléchargeables les fichiers
  modifiés depuis la création du lien, et ajoute les fichiers déposés depuis dans le dossier ;
- **Prolonger** de 7 ou 30 jours : un lien dure au plus 90 jours après sa création, prolongations comprises ;
- **Donner l'accès** à d'autres destinataires, ou retirer celui d'une personne (liens **Utilisateurs Synco**) : réservé
  aux membres du space du fichier ;
- **Journal** : chaque ouverture, téléchargement, mot de passe faux, suspension ou révocation, avec la date ;
- **Révoquer** : coupe le lien aussitôt, après confirmation. Un lien révoqué ne se rouvre pas.

## Voir aussi

- [Partager un fichier](../04-fichiers/partager-un-fichier.md)
- [Stockage](./stockage.md)
- [Fichiers et stockage](../securite/05-fichiers-et-stockage.md)
