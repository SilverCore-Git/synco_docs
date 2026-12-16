---
title: Actions et validation
description: Comment Synco AI demande votre accord avant d'agir - confirmation d'une action, « Toujours accepter », plans d'action à valider, changements de réglages, recherches sur le web et clés d'API collées dans la conversation.
order: 3
group: Utiliser
audience: [membre]
module: ai
keywords: [accepter, refuser, confirmer, validation, toujours accepter, plan d'action, plan, graphe, arrêter le plan, action en attente, réglages, clé API, sk-, recherche web, internet, sécurité]
updated: 2026-12-16
---

# Actions et validation

Synco AI lit sans demander, mais il ne modifie rien sans votre accord. Selon l'endroit où tourne la conversation, cet
accord prend la forme d'une confirmation action par action ou d'un plan d'action à valider.

## Confirmer une action

Dans une conversation qui tourne sur votre appareil, chaque action qui modifie quelque chose s'affiche sous la forme
**Synco AI veut : …**, avec un résumé. Trois choix :

- **Accepter** : l'action est exécutée, avec vos droits ;
- **Toujours accepter « … » (cette session)** : l'action est exécutée, et les suivantes du même type le seront sans
  demander jusqu'à la fin de la session ;
- **Refuser** : rien n'est fait, et l'assistant en est informé.

Une demande d'envoi au support affiche le sujet et le texte complets avant votre accord.

## « Toujours accepter »

« Toujours accepter » évite de redemander pour une action déjà acceptée. Il n'est jamais possible pour une suppression,
un envoi hors de Synco, ni pour un changement des réglages de l'organisation.

Les actions acceptées d'avance pour les conversations sur le runtime sont listées dans vos réglages personnels, onglet
**Agent**, section **Confirmations**, où vous pouvez les retirer (voir [Réglages personnels](./reglages-utilisateur.md)).

L'organisation peut interdire « Toujours accepter » à tout ou partie des membres (voir
[Sécurité et fournisseurs des membres](./administration.md)).

## Valider un plan d'action

Quand la conversation tourne sur le runtime, Synco AI propose ses actions sous la forme d'un
**plan d'action** : la liste de tout ce qu'il compte faire. **Rien n'est fait avant votre accord.**

1. Sur la carte du plan, cliquez sur **Examiner et valider** (ou **Voir le graphe** pour voir les dépendances entre
   actions).
2. Cochez ou décochez les actions. Les actions sensibles sont regroupées sous **À vérifier une par une**. Décocher une
   action décoche aussi celles qui en dépendent.
3. Cliquez sur **Accepter n actions**, ou sur **Refuser tout**.

Les actions acceptées s'exécutent ensuite, en parallèle quand elles ne dépendent pas l'une de l'autre. Le plan affiche
leur état : **En attente**, **En cours**, **Faite**, **Échec**, **Annulée**, **Résultat inconnu** ou **Retirée par
vous**. Si une action échoue, seules les actions qui en dépendent sont annulées.

- **Arrêter le plan** empêche toute nouvelle action ; celles en cours vont à leur terme.
- Certaines actions s'exécutent sur votre appareil, par exemple l'envoi d'un message privé : elles attendent que Synco
  soit ouvert, et s'exécutent tant que l'onglet reste ouvert.
- Un plan validé sur un appareil se suit depuis un autre (**En cours sur votre autre appareil**).
- Un plan compte 100 actions au plus et expire s'il n'est pas validé à temps (**Plan expiré**).

Les plans en attente de votre validation sont aussi listés dans vos réglages personnels, onglet **Agent**, section
**Plans en attente**, avec un bouton **Examiner**.

## Changer les réglages de l'organisation par la conversation

Un membre qui a le droit de régler Synco AI peut demander à l'assistant de modifier un réglage (« active le module
Agenda », « ajoute Mistral »). La demande s'affiche toujours pour validation, même en mode autonome ou avec « Toujours
accepter », et s'exécute sur votre appareil, avec vos droits.

Quand le changement augmente ce que Synco AI peut faire (ouvrir une fonction à plus de membres, par exemple), une
section rouge **Ceci augmente ce que Synco AI peut faire** le signale avant votre accord.

## Recherches sur le web

Si l'organisation a ouvert l'accès web et que vous l'avez activé (voir [Réglages personnels](./reglages-utilisateur.md)),
l'assistant peut chercher sur internet et lire des pages publiques. Quand une recherche ou une adresse semble contenir
une information venant de Synco, une carte vous la montre avant l'envoi : **Synco AI veut envoyer cette recherche sur
internet. Vérifiez-la** (ou **Synco AI veut lire cette page**). Les passages surlignés viennent de vos données Synco.

- **Envoyer** : la recherche part telle qu'affichée ;
- **Ne pas envoyer** : rien ne part.

## Une clé d'API collée dans la conversation

Si votre message contient ce qui ressemble à une clé d'API, il n'est pas envoyé (**Message non envoyé**) : la clé est
retirée, car l'assistant et son fournisseur la verraient. Synco propose à la place une carte de saisie sécurisée :
choisissez le fournisseur, collez la clé, puis **Enregistrer la clé**. Elle part directement à Synco, sans passer par
la conversation. Il faut avoir le droit de régler ce fournisseur.

## Voir aussi

- [Conversations](./conversations.md)
- [Mode runtime](./mode-runtime.md)
- [Le dock Synco AI](./dock-agent.md)
