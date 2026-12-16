---
title: Conversations avec Synco AI
description: Ce que Synco AI sait lire et faire dans l'organisation, le suivi des étapes, joindre un salon, un fichier, une tâche ou un extrait de messages privés, et les fichiers produits par l'agent.
order: 2
group: Utiliser
audience: [membre]
module: ai
keywords: [que peut faire Synco AI, outils, capacités, étapes, joindre, pièce jointe, ressource, contexte, salon, fichier, tâche, messages privés, extrait, résumer, fichier produit, enregistrer dans un espace, limite]
updated: 2026-12-15
---

# Conversations avec Synco AI

Une conversation avec Synco AI ressemble à une discussion, mais l'assistant peut aussi chercher dans Synco et agir.
Ce chapitre décrit ce qu'il sait faire, comment suivre son travail et comment lui donner du contexte.

## Que peut faire Synco AI ?

L'assistant utilise des outils sur tout ce que Synco propose, **avec vos droits** : il ne voit que ce que vous voyez et
ne peut faire que ce que vous pourriez faire vous-même.

- **Chercher et lire** : spaces, salons et leurs messages, vos messages privés, membres, tâches, agenda, fichiers,
  notifications, tickets de support, rapports, et cette documentation.
- **Communiquer** : envoyer, modifier ou transférer un message, réagir, écrire en message privé.
- **Organiser** : créer ou régler un space, un salon, une catégorie ; gérer les membres d'un salon, les rôles, les
  invitations, les webhooks.
- **Tâches, agenda, fichiers** : créer, modifier, terminer ou supprimer une tâche ; créer un évènement, inviter,
  ajouter un rappel ; créer un dossier ou un fichier texte, déplacer des fichiers.
- **Chercher sur le web**, si l'organisation l'a ouvert et que vous l'avez activé (voir
  [Actions et validation](./actions-et-validation.md#recherches-sur-le-web)).

Toute action qui modifie quelque chose vous est d'abord soumise (voir [Actions et validation](./actions-et-validation.md)).
Les lectures se font sans demander.

## Suivre le travail de l'assistant

- Chaque outil utilisé s'affiche dans la réponse, avec son résultat : liste de tâches, messages trouvés, fichiers…
  Les éléments trouvés sont cliquables (**Ouvrir**, **Rejoindre** pour un salon vocal).
- Pour un travail en plusieurs étapes, une carte **Étapes** en tête de la réponse se met à jour au fil du travail.
- Une mention sous votre message indique quand des souvenirs ont été transmis à l'agent (voir
  [Mémoire](./memoire.md)).

## Joindre un salon, un fichier ou une tâche

Le bouton **Joindre**, à côté du champ de saisie, donne un contexte précis à l'assistant.

1. Cliquez sur **Joindre**.
2. Choisissez l'onglet (salons, fichiers, tâches ou **Messages privés**), cherchez, puis sélectionnez l'élément.
3. L'élément apparaît en puce au-dessus du champ ; il part avec votre prochain message.

Limites : 5 ressources au plus par message, 20 au plus par conversation. Vous ne pouvez joindre que ce à quoi vous avez
accès ; si votre accès est retiré ensuite, l'assistant ne peut plus le lire.

## Joindre un extrait de messages privés

Un message privé n'est jamais joint comme référence : seule une **copie figée** de l'extrait choisi entre dans la
conversation.

1. **Joindre › Messages privés**, puis choisissez la personne.
2. Synco affiche un avertissement : les messages copiés contiennent les mots de cette personne, qui ne sera pas
   prévenue, et ils seront transmis au fournisseur d'IA de la conversation.
3. Cochez **J'ai compris**, puis **Copier dans la conversation**.

Seuls les derniers messages sont copiés : 200 messages ou 64 Kio au plus. Les fichiers et images ne sont pas copiés.

Sans extrait joint, l'assistant peut aussi lire une de vos conversations privées si votre demande le nécessite. Cette
lecture se fait sur votre appareil, où les messages sont déchiffrés ; le texte lu est ensuite transmis au fournisseur
d'IA de la conversation, comme tout ce que l'assistant lit.

## Les fichiers produits par l'agent

Quand vous lui demandez un document (un compte rendu, un tableau), l'assistant peut produire un fichier, qui apparaît
dans la conversation. Ouvrez-le pour le lire, ou utilisez **Enregistrer dans un espace** pour le ranger dans un dossier
d'un space (**Enregistrer ici**).

## Ce que Synco AI ne fait pas

- Il n'a pas accès aux salons, fichiers ou messages privés auxquels vous n'avez pas accès.
- Il ne modifie rien sans votre accord, sauf les actions que vous avez choisi de toujours accepter et, en mode
  autonome, la création de salons (voir [Mode runtime](./mode-runtime.md)).

## Voir aussi

- [Premiers pas](./premiers-pas.md)
- [Actions et validation](./actions-et-validation.md)
- [Confidentialité](./confidentialite.md)
