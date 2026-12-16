---
title: Mode runtime
description: Faire tourner une conversation Synco AI sur le runtime de l'organisation pour qu'elle continue app fermée - confier ses clés, basculer et revenir en local, mode autonome, sous-tâches, notifications de l'agent.
order: 5
group: Utiliser
audience: [membre]
module: ai
keywords: [runtime, arrière-plan, app fermée, tâche longue, délégation, confier ses clés, révoquer, empreinte, basculer, revenir en local, mode autonome, autonome, sous-tâche, sous-agent, notifications de l'agent, clé manquante]
updated: 2026-12-16
---

# Mode runtime

Par défaut, Synco AI tourne sur votre appareil et s'arrête quand vous fermez Synco. Si votre organisation a installé un
**runtime**, un serveur qu'elle héberge elle-même, l'agent peut y continuer une conversation pendant que l'app est
fermée : une tâche longue avance, et vous êtes prévenu quand il a besoin de vous ou quand il a fini.

## Ce qu'il faut pour utiliser le runtime

- un runtime appairé à l'organisation et le mode runtime autorisé (voir [Runtime de l'organisation](./runtime.md)) ;
- que l'organisation vous autorise à vous en servir : par défaut, personne ne l'est (voir
  [Sécurité et fournisseurs des membres](./administration.md)) ;
- que vous confiiez vos clés au runtime.

Sans autorisation, vos réglages indiquent **Votre organisation ne vous autorise pas à utiliser le runtime.**

## Confier ses clés au runtime

Le runtime doit pouvoir lire les salons chiffrés auxquels vous avez accès. Vous lui confiez donc vos clés, pour une
durée limitée : la **délégation**.

1. Ouvrez vos réglages personnels de Synco AI (voir [Réglages personnels](./reglages-utilisateur.md)), onglet **Agent**.
2. Sous **Où tourne l'agent**, choisissez **Sur le runtime de l'organisation**.
3. À la première fois sur cet appareil, comparez l'empreinte du runtime avec celle que vous a communiquée
   l'administrateur, puis cliquez sur **Je reconnais cette empreinte**.

La section **Vos clés confiées au runtime** indique alors combien de clés il détient. La délégation dure au plus la
durée fixée par l'organisation (7 jours par défaut) et se renouvelle à chaque ouverture de Synco ; **Renouveler la
délégation** la prolonge tout de suite. **Révoquer** la retire : l'agent tourne de nouveau sur votre appareil.

> **Attention :** si la clé du runtime change, Synco affiche l'empreinte épinglée sur cet appareil et celle présentée
> maintenant, et refuse de continuer. N'acceptez la nouvelle clé (**J'ai vérifié, accepter la nouvelle clé**) qu'après
> avoir vérifié avec un administrateur.

Quand un nouveau salon est créé pendant votre absence, le runtime n'a pas encore sa clé. Synco vous prévient
(**Ouvrez Synco pour donner accès à de nouveaux salons à Synco AI.**) : la clé est transmise à votre prochaine
ouverture.

## Basculer une conversation sur le runtime

Dans une conversation, le bouton **Faire tourner sur le runtime** la confie au runtime. La conversation continue
ensuite même si vous fermez Synco ; à votre retour, l'historique contient le travail fait entre-temps.

Pour la reprendre sur votre appareil, utilisez **Revenir en local**. Aucun message n'est perdu dans un sens ou dans
l'autre. Si le runtime est hors ligne, vos réglages l'indiquent : **Hors ligne : votre délégation reste en place et
reprend dès son retour.**

Sur le runtime, les actions de l'agent passent par des plans d'action à valider (voir
[Actions et validation](./actions-et-validation.md#valider-un-plan-d-action)).

## Le mode autonome

Par défaut, chaque action est un plan que vous validez. Le mode autonome laisse Synco AI **créer des salons** sans plan
à valider ; toutes les autres actions passent toujours par un plan, et les changements de réglages de l'organisation
restent toujours soumis à votre clic.

1. L'organisation doit vous autoriser le mode autonome (personne par défaut).
2. Dans **Agent › Mode autonome**, activez **Laisser Synco AI créer des salons sans me demander**.
3. Lisez l'avertissement, cochez **J'ai compris**, puis **Activer**.

Le mode autonome ne fonctionne que quand l'agent tourne sur le runtime. Si l'organisation vous retire l'autorisation,
vos conversations reprennent en mode plan.

## Les sous-tâches

Quand l'organisation a ouvert les sous-agents, l'agent qui tourne sur le runtime peut confier une partie du travail à
d'autres instances de lui-même : résumer deux salons en parallèle, par exemple. Chaque sous-tâche s'affiche dans une
carte **Sous-tâche**, avec son état, que l'on peut **Suivre en direct**. Seul son résultat entre dans la conversation.

- 8 sous-tâches au plus par tour, 3 en même temps.
- Les modifications qu'une sous-tâche propose rejoignent le plan d'action de la conversation, à valider comme les
  autres.
- Synco choisit le modèle selon la difficulté : le **modèle économique** pour une tâche simple, le **modèle puissant**
  pour une analyse difficile, s'ils sont configurés.
- Si l'agent veut envoyer une sous-tâche chez un autre fournisseur que celui de la conversation, il vous demande votre
  accord : une fois, pour cette conversation, toujours, ou refuser. Sans accord, la sous-tâche reste chez le
  fournisseur de la conversation.

## Les notifications de l'agent

Dans **Agent › Notifications**, **Me prévenir quand l'agent a besoin de moi** active les notifications de Synco AI.
Vous choisissez ensuite les cas : **Une question**, **Un plan à valider**, **Une clé manquante**, **Une tâche
terminée** et **Un échec**.

Ces choix pilotent la notification, le push et la bulle du dock. Aucune notification ne montre le contenu d'une
conversation : elles disent seulement, par exemple, **Synco AI attend votre confirmation.**

## Voir aussi

- [Runtime de l'organisation](./runtime.md)
- [Actions et validation](./actions-et-validation.md)
- [Réglages personnels](./reglages-utilisateur.md)
