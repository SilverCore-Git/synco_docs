---
title: Confidentialité de Synco AI
description: Qui peut lire vos conversations Synco AI selon le fournisseur (local, serveur de l'organisation, cloud, fournisseur privé, runtime), ce qui est chiffré, ce qui part sur internet et ce qui reste sur votre appareil.
order: 8
group: Utiliser
audience: [membre, admin-org]
module: ai
keywords: [confidentialité, vie privée, données, RGPD, chiffrement, E2EE, qui voit mes conversations, fournisseur cloud, OpenAI voit, local, privé, sous-traitant, données personnelles, non chiffrée]
updated: 2026-12-22
---

# Confidentialité de Synco AI

Pour vous répondre, Synco AI doit envoyer votre demande et ce qu'il lit dans Synco à un modèle d'IA. Où part ce texte
dépend du fournisseur de la conversation. Ce chapitre résume qui peut le lire dans chaque cas.

## Qui lit vos conversations, selon le fournisseur

| Fournisseur | Où part le texte | Qui peut le lire |
|---|---|---|
| **WebGPU (local)** | Nulle part : le modèle tourne sur votre carte graphique. | Vous seul. |
| **Serveur client (API custom)**, **Passerelle Synco AI** | Votre navigateur l'envoie directement au serveur de l'organisation, sans passer par Synco. | L'organisation qui héberge ce serveur. |
| **OpenAI**, **Google Gemini**, **Mistral AI**, **Anthropic (Claude)** | Le serveur de Synco le transmet au fournisseur, avec la clé de l'organisation. | Le fournisseur, selon sa politique de confidentialité. |
| **Fournisseur privé** (votre propre clé) | Chez le fournisseur choisi, sous votre propre compte. | Ce fournisseur ; l'organisation n'a pas de contrat avec lui pour ces données. |
| **Runtime de l'organisation** | Le runtime, puis le fournisseur configuré dans le runtime. | Le runtime détient ses propres clés : ni l'organisation, ni Synco ne voient le contenu. Le fournisseur du runtime le traite. |

Le fournisseur de la conversation s'affiche dans le bouton **Fournisseur et modèle**, sous le champ de saisie.

## L'historique des conversations

Le bandeau **Conversation non chiffrée de bout en bout : le serveur peut en lire le contenu.** s'affiche en haut de
la conversation quand le serveur de Synco peut la lire :

- avec un fournisseur qui passe par lui : **OpenAI**, **Google Gemini**, **Mistral AI**, **Anthropic (Claude)** ;
- pour une ancienne conversation enregistrée en clair.

Avec les autres fournisseurs, la conversation est enregistrée chiffrée et le bandeau n'apparaît pas.

Chaque membre ne voit que ses propres conversations ; les administrateurs n'y ont pas accès.

## Ce qui ne quitte pas votre appareil

- Les statistiques de consommation de vos réglages personnels.
- Les modèles locaux téléchargés.
- Les messages privés : ils sont déchiffrés sur votre appareil. Mais quand l'assistant en lit, ou quand vous en
  copiez un extrait, le texte est transmis au fournisseur de la conversation.

## La mémoire

Vos souvenirs sont chiffrés par votre appareil : ni les administrateurs, ni l'équipe Synco ne peuvent les lire. Ceux
qui servent à une conversation sont transmis à son fournisseur. Voir [Mémoire](./memoire.md).

## Les recherches sur le web

Une recherche web part chez le service de recherche choisi par l'organisation (ou celui de son runtime). Ce qui semble
contenir une information de Synco vous est montré avant l'envoi. Sans runtime, Synco transmet les recherches sans les
enregistrer, et les pages lues voient l'adresse de Synco, jamais la vôtre.

## Les notifications

Les notifications de Synco AI (application, push, e-mail) ne contiennent jamais le contenu d'une conversation.

## Vos données

La page **Mes données** liste ce que Synco garde sur vous et sur l'agent (mémoire, fournisseurs personnels, accords de
fournisseur), pourquoi, jusqu'à quand, et comment l'exporter ou le supprimer. Voir
[Mes données](../01-prise-en-main/mes-donnees.md).

## Voir aussi

- [Fournisseurs et modèles](./fournisseurs-et-modeles.md)
- [Mode runtime](./mode-runtime.md)
- [Documentation de sécurité](../securite/README.md)
