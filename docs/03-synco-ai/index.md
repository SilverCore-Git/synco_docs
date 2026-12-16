---
title: Synco AI
description: L'assistant IA de Synco - ce qu'il fait dans l'organisation, où il tourne (appareil, serveur de Synco, runtime), les chapitres pour l'utiliser, l'administrer et l'auto-héberger.
order: 0
group: Utiliser
audience: [membre, admin-org]
module: ai
keywords: [Synco AI, IA, intelligence artificielle, assistant, agent, chatbot, LLM, ChatGPT, Claude, Mistral, Gemini, module IA]
updated: 2026-12-15
---

# Synco AI

Synco AI est l'assistant de votre organisation. Vous lui écrivez comme à un collègue ; il lit ce à quoi vous avez
accès dans Synco (salons, messages, tâches, agenda, fichiers) et agit pour vous : créer une tâche, poster un message,
préparer un salon, planifier un évènement. Il ne fait jamais rien que vous ne pourriez pas faire vous-même, et toute
modification passe par votre accord.

Synco AI est un module : il n'apparaît que si l'organisation l'a activé (voir
[Présentation de Synco](../01-prise-en-main/presentation.md)).

## Où tourne l'assistant ?

Selon les fournisseurs activés par l'organisation et vos choix, l'assistant fonctionne de trois façons :

| Où | Fournisseurs | Ce qu'il faut savoir |
|---|---|---|
| **Sur votre appareil** | **WebGPU (local)**, **Serveur client (API custom)**, **Passerelle Synco AI (auto-hébergée)** | L'agent tourne dans votre navigateur ; le modèle est sur votre carte graphique ou sur un serveur que l'organisation contrôle. Il s'arrête quand vous fermez Synco. |
| **Chez un fournisseur cloud** | **OpenAI**, **Google Gemini**, **Mistral AI**, **Anthropic (Claude)** | Vos demandes et les données lues pour y répondre partent chez ce fournisseur, avec la clé de l'organisation. |
| **Sur le runtime de l'organisation** | Ceux configurés dans le runtime | Un serveur hébergé par l'organisation continue le travail quand l'app est fermée. Voir [Mode runtime](./mode-runtime.md). |

## Utiliser

- [Premiers pas](./premiers-pas.md) : ouvrir Synco AI, démarrer une conversation, choisir le fournisseur, le modèle et
  la profondeur de réflexion.
- [Conversations](./conversations.md) : ce que l'agent sait faire, les étapes, joindre un salon, un fichier, une tâche
  ou un extrait de messages privés, les fichiers produits par l'agent.
- [Actions et validation](./actions-et-validation.md) : confirmer une action, « Toujours accepter », les plans
  d'action, les changements de réglages.
- [Le dock Synco AI](./dock-agent.md) : l'assistant en bas à droite, **Ctrl+J**, **Demander à Synco AI** sur un
  élément.
- [Mode runtime](./mode-runtime.md) : laisser l'agent travailler app fermée, mode autonome, sous-tâches, notifications.
- [Mémoire](./memoire.md) : ce que l'agent retient de vous d'une conversation à l'autre.
- [Réglages personnels](./reglages-utilisateur.md) : vos fournisseurs, vos statistiques, les modèles locaux.
- [Confidentialité](./confidentialite.md) : qui voit quoi, selon le fournisseur.

## Administrer

- [Fournisseurs et modèles](./fournisseurs-et-modeles.md) : activer les fournisseurs, les clés, les modèles, la
  recherche sur le web.
- [Sécurité et fournisseurs des membres](./administration.md) : qui peut utiliser les fonctions sensibles, le journal
  des politiques, les fournisseurs privés.
- [Runtime de l'organisation](./runtime.md) : appairer, régler et héberger le runtime.

## Voir aussi

- [Accueil de l'organisation](../01-prise-en-main/accueil-organisation.md)
- [Se repérer dans l'interface](../01-prise-en-main/interface.md)
