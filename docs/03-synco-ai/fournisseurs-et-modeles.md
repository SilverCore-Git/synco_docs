---
title: Fournisseurs et modèles
description: Configurer Synco AI pour l'organisation - activer les fournisseurs (local, serveur, passerelle, OpenAI, Gemini, Mistral, Claude), clés d'API, modèles proposés, modèles économique et puissant, fournisseur par défaut, recherche sur le web et profondeur de réflexion.
order: 10
group: Administrer
audience: [admin-org]
module: ai
keywords: [configurer Synco AI, fournisseur, clé API, OpenAI, GPT, Gemini, Mistral, Anthropic, Claude, Ollama, vLLM, serveur custom, passerelle, gateway, modèle par défaut, modèle économique, modèle puissant, consommation, compte, quota, recherche web, Linkup, Brave, Staan, Mojeek]
updated: 2026-12-16
---

# Fournisseurs et modèles

Les administrateurs choisissent quels fournisseurs d'IA les membres peuvent utiliser avec Synco AI, avec quelles clés
et quels modèles. Réservé aux membres ayant la permission **Synco IA**. La page est dans **Paramètres › Synco AI ›
Fournisseurs**.

Si le module n'est pas inclus dans votre organisation, la page affiche **Module non inclus** et rien n'est modifiable.

## Activer un fournisseur

La page présente deux familles :

**Local / Auto-hébergé**

- **WebGPU (local)** : le modèle tourne sur la carte graphique de chaque membre. Gratuit et entièrement privé, mais
  dépendant des performances de chaque machine. Aucun réglage : chaque membre télécharge le modèle adapté à son matériel
  au premier usage.
- **Serveur client (API custom)** : votre propre serveur, local ou distant, avec une API compatible OpenAI (Ollama,
  vLLM…). Renseignez l'**URL de l'endpoint**.
- **Passerelle Synco AI (auto-hébergée)** : votre passerelle devant un Ollama que vous contrôlez. L'agent tourne dans le
  navigateur du membre, qui appelle la passerelle directement (pas le serveur de Synco), avec son compte Synco pour
  s'authentifier ; aucune clé à distribuer. Renseignez l'**URL de votre Synco AI Gateway**.

**Fournisseurs API Cloud** : **OpenAI**, **Google Gemini**, **Mistral AI** et **Anthropic (Claude)**. Renseignez la
**Clé API** du compte de l'organisation et cochez **J'accepte que ces données soient traitées par un service tiers**.

> **Attention :** avec un fournisseur cloud, les requêtes, les documents analysés et l'historique des conversations
> sont transmis à ce fournisseur et traités sur ses serveurs, selon sa politique de confidentialité. N'y envoyez pas
> d'informations sensibles sans accord d'entreprise avec lui. Pour une confidentialité totale, préférez **WebGPU
> (local)** ou un serveur que vous hébergez.

Une clé enregistrée n'est plus jamais affichée : collez-en une nouvelle pour la remplacer, ou supprimez-la.

## Choisir les modèles proposés

Pour chaque fournisseur, **Modèles disponibles pour les membres** liste les modèles parmi lesquels chacun choisit dans
la conversation ; le modèle par défaut sert tant qu'un membre n'a rien choisi. Avec une clé renseignée, **Charger les
modèles** récupère la liste complète du fournisseur ; vous pouvez aussi saisir n'importe quel identifiant.

**Modèle économique** et **Modèle puissant** (facultatifs) servent aux sous-tâches : Synco choisit parmi eux selon la
difficulté de chaque sous-tâche. Sans choix, le modèle habituel sert partout.

## Le compte du fournisseur

Pour un fournisseur cloud appelé avec la clé de l'organisation, le panneau **Compte** affiche la consommation de ce
mois-ci et du mois précédent (appels, tokens, dont tokens de raisonnement) et les limites du compte relevées sur la
dernière réponse du fournisseur. **Actualiser** relit le compte. Certains fournisseurs ne renvoient pas leurs limites :
consultez alors leur console.

## Fournisseur par défaut

**Fournisseur par défaut** désigne le fournisseur utilisé tant qu'un membre n'en a pas choisi un autre dans
l'assistant. Chaque membre peut en changer pour lui-même parmi ceux que vous avez activés. Il faut au moins un
fournisseur activé pour que l'assistant soit utilisable.

## Fournisseurs privés des membres

La section **Fournisseurs privés des membres : types permis** fixe les types de fournisseur que les membres peuvent
ajouter eux-mêmes, quand les fournisseurs privés sont autorisés (voir
[Sécurité et fournisseurs des membres](./administration.md)).

## Recherche sur le web

La section **Recherche sur le web** permet à Synco AI de chercher sur internet et de lire des pages publiques.

- **Sans runtime**, les recherches partent chez le service que vous reliez dans **Service de recherche** : **Linkup**,
  **Brave Search**, **Staan** ou **Mojeek**, avec la clé du compte de l'organisation chez ce service, qui vous facture
  directement. Le panneau affiche l'état du compte (crédits ou recherches restantes, usage de l'heure).
- **Avec un runtime actif**, les recherches passent uniquement par lui ; le service choisi ici s'appliquera si le
  runtime est retiré.
- **Aucun** supprime les clés enregistrées : l'agent ne peut plus chercher sur internet (sauf par un runtime).

Relier un service ne suffit pas : il faut aussi ouvrir l'accès web aux membres concernés, qui l'activent ensuite
eux-mêmes (voir [Sécurité et fournisseurs des membres](./administration.md)).

## Profondeur de réflexion par défaut

**Profondeur de réflexion par défaut** fixe combien l'IA réfléchit avant de répondre, pour les membres qui n'ont pas
choisi. Les modèles qui ont un réglage natif l'utilisent directement ; pour les autres, une consigne adaptée est
ajoutée, et l'effet dépend du modèle.

## Voir aussi

- [Sécurité et fournisseurs des membres](./administration.md)
- [Runtime de l'organisation](./runtime.md)
- [Confidentialité](./confidentialite.md)
