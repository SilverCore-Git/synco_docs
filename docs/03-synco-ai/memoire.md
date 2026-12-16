---
title: Mémoire de Synco AI
description: Ce que Synco AI retient de vous d'une conversation à l'autre - activer la mémoire, ajouter, valider, modifier ou effacer un souvenir, limites, durée de conservation et confidentialité.
order: 6
group: Utiliser
audience: [membre]
module: ai
keywords: [mémoire, souvenir, retenir, retiens que, préférences, personnalisation, oublier, tout effacer, utiliser ma mémoire, souvenirs utilisés]
updated: 2026-12-16
---

# Mémoire de Synco AI

La mémoire permet à Synco AI de garder des informations sur vous d'une conversation à l'autre : vos préférences de
réponse, votre équipe, vos sujets en cours. Elle vaut pour une organisation seulement, et rien n'est retenu sans votre
accord : vous validez le texte exact de chaque souvenir.

La mémoire n'est disponible que si l'organisation l'a ouverte (par défaut, elle est fermée ; voir
[Sécurité et fournisseurs des membres](./administration.md)). Sinon, l'onglet l'indique : **La mémoire n'est pas
activée par votre organisation**. Ce que vous aviez déjà retenu reste alors lisible et effaçable, mais n'est plus
transmis à l'agent.

## Où gérer sa mémoire

Dans vos réglages personnels de Synco AI, onglet **Mémoire** (voir [Réglages personnels](./reglages-utilisateur.md)),
la section **Ma mémoire** liste vos souvenirs de l'organisation, avec leur catégorie et leur date d'expiration.

## Ajouter un souvenir

Trois façons :

- **Vous-même** : dans **Retenir quelque chose**, écrivez le texte (par exemple « réponds-moi en tableaux quand tu
  compares des options »), choisissez une catégorie si besoin, puis **Retenir**.
- **En le demandant** : dites « retiens que… » dans une conversation.
- **Sur proposition de l'agent** : une carte **Retenir ceci ?** montre le texte proposé, que vous pouvez modifier.
  **Retenir** l'enregistre tel qu'écrit ; **Pas maintenant** n'enregistre rien.

Quand des souvenirs ont servi à une réponse, une mention l'indique sous votre message.

## Modifier, garder ou effacer

- **Modifier** change le texte d'un souvenir.
- **Garder** le conserve un an de plus.
- **Supprimer** l'efface.
- **Tout effacer** supprime tous vos souvenirs et la clé qui les protège.

Un champ de recherche retrouve un souvenir par son texte.

## Couper la mémoire sans l'effacer

L'interrupteur **Utiliser ma mémoire** suit votre compte : il vaut dans toutes vos organisations et sur tous vos
appareils. Éteint, l'agent ne reçoit plus aucun souvenir et ne vous en propose plus. Vos souvenirs restent lisibles,
modifiables et effaçables.

## Limites et conservation

- 100 souvenirs au plus par organisation : au-delà, supprimez-en un avant d'en ajouter.
- Un souvenir s'efface un an après sa dernière modification, sauf si vous le gardez.
- Votre mémoire d'une organisation est effacée quand vous la quittez.

## Qui peut lire vos souvenirs ?

Vos souvenirs sont chiffrés par votre appareil : ni vos administrateurs, ni l'équipe Synco ne peuvent les lire. Ceux
qui servent à une conversation sont transmis au fournisseur d'IA qui la traite. Une copie de la clé peut être confiée
au runtime de l'organisation quand vous l'utilisez ; après **Tout effacer**, elle ne lit plus rien.

La page **Mes données**, section **Ma mémoire Synco AI**, permet de **Télécharger ma mémoire (déchiffrée)** (voir
[Mes données](../01-prise-en-main/mes-donnees.md)).

## Voir aussi

- [Réglages personnels](./reglages-utilisateur.md)
- [Confidentialité](./confidentialite.md)
