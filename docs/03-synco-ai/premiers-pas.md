---
title: Premiers pas avec Synco AI
description: Ouvrir Synco AI, démarrer et retrouver une conversation, choisir le fournisseur, le modèle et la profondeur de réflexion, premier téléchargement du modèle local.
order: 1
group: Utiliser
audience: [membre]
module: ai
keywords: [ouvrir Synco AI, nouveau chat, nouvelle conversation, historique, choisir le modèle, changer de modèle, fournisseur, profondeur de réflexion, effort, raisonnement, WebGPU, modèle local, téléchargement, supprimer une conversation]
updated: 2026-12-22
---

# Premiers pas avec Synco AI

Synco AI s'ouvre depuis la Spacebar, l'accueil ou n'importe où avec **Ctrl+J**. Ce chapitre explique comment démarrer
une conversation et choisir le modèle qui vous répond. Disponible quand le module Synco AI est activé dans
l'organisation et qu'au moins un fournisseur est activé par un administrateur.

## Ouvrir Synco AI

- **La page Synco AI** : icône **Synco AI** de la Spacebar. La barre latérale liste vos conversations (**Historique**)
  et propose **Nouveau chat**.
- **Le dock** : **Ctrl+J** (**Cmd+J** sur macOS), ou **Demander à l'IA** dans les actions rapides de l'accueil, ouvre
  l'assistant en bas à droite sans quitter la page en cours (voir [Le dock Synco AI](./dock-agent.md)).

![La page Synco AI sur une nouvelle conversation, avec cinq repères numérotés](./captures/page-synco-ai-light.webp)
![La page Synco AI sur une nouvelle conversation, avec cinq repères numérotés](./captures/page-synco-ai-dark.webp)

1. **Nouveau chat** démarre une conversation.
2. **Historique** : vos conversations de l'organisation ; un clic en rouvre une.
3. Le champ **Demandez-moi n'importe quoi…**.
4. **Fournisseur et modèle** : ici Anthropic (Claude) et son modèle par défaut.
5. **Profondeur de réflexion** : **Bas**, **Moyen** ou **Haut**.

Avec un fournisseur qui passe par le serveur de Synco (OpenAI, Google Gemini, Mistral AI, Anthropic (Claude)), un
bandeau rappelle en haut que la conversation n'est pas chiffrée de bout en bout (voir
[Confidentialité](./confidentialite.md#l-historique-des-conversations)).

## Démarrer une conversation

1. Cliquez sur **Nouveau chat**.
2. Écrivez votre demande dans le champ **Demandez-moi n'importe quoi…**, puis envoyez.
3. L'assistant répond au fil de l'eau. Pendant qu'il travaille, le bouton d'envoi devient **Annuler** : il arrête la
   réponse en cours.

Un message envoyé pendant que l'assistant répond attend son tour (**En file : traité dès que Synco AI a fini.**). Hors
ligne, les conversations restent lisibles, mais l'écriture et la validation des actions sont désactivées.

Pour une question sur Synco lui-même (« comment inviter quelqu'un ? »), l'assistant consulte cette documentation et
vous répond en la citant.

## Retrouver ou supprimer une conversation

Vos conversations de l'organisation sont listées sous **Historique**, dans la barre latérale de la page Synco AI. Un
clic en rouvre une ; l'icône **Supprimer** l'efface. Chaque membre ne voit que ses propres conversations.

## Choisir le fournisseur et le modèle

Le bouton **Fournisseur et modèle**, sous le champ de saisie, liste les fournisseurs activés par l'organisation et
leurs modèles. Le modèle marqué **Défaut** est celui choisi par l'administrateur ; **Recommandé** signale les modèles
conseillés. Vos propres fournisseurs, si l'organisation les autorise, apparaissent sous **Mes fournisseurs** (voir
[Réglages personnels](./reglages-utilisateur.md)).

Changer de fournisseur en cours de conversation :

- vers un fournisseur de la même famille, le texte de la conversation est repris dans une nouvelle session ;
- vers une autre famille, une nouvelle conversation commence.

Dans les deux cas, l'ancienne conversation reste dans l'historique. On ne change pas de modèle pendant une réponse.

## Régler la profondeur de réflexion

Le bouton **Profondeur de réflexion** règle combien l'IA réfléchit avant de répondre :

- **Bas** : réponses rapides et directes, moins de tokens consommés ;
- **Moyen** : bon équilibre entre rapidité et pertinence ;
- **Haut** : réflexion plus poussée, plus pertinente mais plus lente et plus coûteuse.

La valeur de départ est fixée par l'administrateur. Selon le modèle, l'effet est plus ou moins marqué.

## Le modèle local (WebGPU)

Avec le fournisseur **WebGPU (local)**, le modèle tourne sur la carte graphique de votre ordinateur : rien ne quitte
votre appareil.

- Au premier usage, Synco télécharge le modèle recommandé pour votre machine. Le téléchargement continue en arrière-plan
  pendant que vous utilisez Synco, peut être mis en pause et reprend où il s'est arrêté. Vous pouvez déjà écrire votre
  message : il partira dès que le modèle sera prêt.
- Il faut un navigateur qui donne accès à la carte graphique (WebGPU), par exemple une version récente de Google
  Chrome, Edge ou Brave. Si votre matériel n'est pas compatible, Synco l'indique avec des pistes de résolution.

Les modèles téléchargés se gèrent dans les réglages personnels, onglet **Modèles locaux** (voir
[Réglages personnels](./reglages-utilisateur.md)).

## Voir aussi

- [Conversations](./conversations.md)
- [Le dock Synco AI](./dock-agent.md)
- [Confidentialité](./confidentialite.md)
