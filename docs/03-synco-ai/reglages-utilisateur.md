---
title: Réglages personnels de Synco AI
description: La fenêtre des réglages personnels de Synco AI - où tourne l'agent, mode autonome, accès web, confirmations, notifications, statistiques, fournisseurs privés, mémoire, modèles locaux et dépannage.
order: 7
group: Utiliser
audience: [membre]
module: ai
keywords: [réglages IA, paramètres Synco AI, mes fournisseurs, ma clé, clé personnelle, fournisseur privé, statistiques, consommation, tokens, modèles locaux, GPU, accès web, confirmations, notifications, débogage, rapport]
updated: 2026-12-22
---

# Réglages personnels de Synco AI

Chaque membre règle Synco AI pour lui-même dans une fenêtre dédiée : où tourne son agent, ses fournisseurs, sa
mémoire, ses statistiques. Ces réglages ne changent rien pour les autres membres.

## Ouvrir les réglages

1. Ouvrez la page Synco AI (icône **Synco AI** de la Spacebar).
2. Dans la barre latérale, ouvrez le menu à côté du titre, puis cliquez sur **Paramètres**.

La fenêtre a six onglets : **Agent**, **Statistiques**, **Mes fournisseurs**, **Mémoire**, **Modèles locaux** et
**Débogage**.

## Onglet Agent

![La fenêtre des réglages de Synco AI ouverte sur l'onglet Agent, avec cinq repères numérotés](./captures/reglages-agent-light.webp)
![La fenêtre des réglages de Synco AI ouverte sur l'onglet Agent, avec cinq repères numérotés](./captures/reglages-agent-dark.webp)

Repères de l'onglet **Agent** :

1. Les six onglets de la fenêtre, de **Agent** à **Débogage**.
2. **Où tourne l'agent** : **Sur cet appareil** ou **Sur le runtime de l'organisation**, avec l'état du runtime
   (**En ligne**) et l'empreinte de sa clé.
3. **Mode autonome** : grisé tant que l'agent tourne sur cet appareil.
4. **Accès web** : activé ici, avec le service qui reçoit les recherches.
5. **Confirmations** : les actions toujours acceptées ; la croix d'une action la retire.

- **Où tourne l'agent** : **Sur cet appareil** ou **Sur le runtime de l'organisation**, avec l'état de votre
  délégation (voir [Mode runtime](./mode-runtime.md)).
- **Mode autonome** : **Laisser Synco AI créer des salons sans me demander**, si l'organisation vous y autorise et
  seulement quand l'agent tourne sur le runtime de l'organisation.
- **Accès web** : **Laisser Synco AI chercher sur internet**, si l'organisation l'a ouvert. Un avertissement nomme le
  service qui recevra vos recherches ; cochez **J'ai compris**, puis **Activer**. Ce qui semble venir de Synco vous est
  montré avant l'envoi (voir [Actions et validation](./actions-et-validation.md#recherches-sur-le-web)).
- **Confirmations** : les actions que vous avez choisi de toujours accepter. Retirez-en une pour que Synco AI vous
  redemande.
- **Notifications** : quand l'agent vous prévient (une question, un plan à valider, une clé manquante, une tâche
  terminée, un échec).
- **Plans en attente** : les plans d'action pas encore validés, avec **Examiner**.
- **Vos données** : **Ouvrir** mène à la page **Mes données**.

## Onglet Statistiques

**Ce que consomme votre agent**, en tokens : par jour, par conversation, par outil, par modèle, pour les sous-tâches
et les plans d'action. Ces chiffres sont comptés sur cet appareil, à partir de ce qui n'est pas chiffré : jamais le
contenu de vos conversations, et rien n'en est envoyé. **Réinitialiser** les remet à zéro.

## Onglet Mes fournisseurs

Si l'organisation autorise les fournisseurs IA privés, vous pouvez brancher votre propre compte (Claude, OpenAI,
Mistral, Gemini) ou un serveur que vous contrôlez. Il apparaît ensuite, pour vous seul, dans le choix du fournisseur.

1. Cliquez sur **Ajouter**.
2. Choisissez le **Type** parmi ceux que l'organisation permet, donnez un **Nom**, renseignez la **Clé API** ou
   l'adresse du serveur, puis les **Modèles** proposés.
3. Lisez l'avertissement, cochez **J'ai compris**, puis enregistrez.

Votre clé est chiffrée et n'est jamais montrée aux administrateurs. Ils voient en revanche que vous avez ajouté ce
fournisseur et peuvent le bloquer : il apparaît alors **Interdit**, sa clé est effacée, et vous pouvez seulement le
supprimer. Vos conversations avec ce fournisseur partent sous votre propre compte : votre organisation n'a pas de
contrat avec lui pour ces données.

La section **Fournisseurs autorisés pour les sous-tâches** liste les accords « toujours » donnés pour envoyer des
sous-tâches chez un autre fournisseur ; **Retirer** en supprime un.

Si l'organisation n'autorise pas les fournisseurs privés, l'onglet affiche **Fournisseurs privés désactivés**.

## Onglet Mémoire

Vos souvenirs et l'interrupteur **Utiliser ma mémoire**. Voir [Mémoire](./memoire.md).

## Onglets Modèles locaux et Débogage

Pour le fournisseur **WebGPU (local)** :

- la mémoire graphique utilisée, et **Décharger le GPU** pour la libérer ;
- les **Modèles téléchargés dans le navigateur**, avec **Supprimer** pour libérer l'espace disque (un modèle supprimé
  est retéléchargé si vous le choisissez de nouveau) ;
- **Charger le modèle à l'ouverture** et **Préchargement en arrière-plan** ;
- en cas de problème : **Réinitialiser** la limite de modèle retenue après un manque de mémoire graphique, **Tout
  supprimer** (modèles et fichiers de configuration IA du navigateur), **Copier** un rapport du matériel et de l'état du
  modèle à joindre à une demande de support, et **Journaux détaillés** dans la console du navigateur.

## Voir aussi

- [Mode runtime](./mode-runtime.md)
- [Mémoire](./memoire.md)
- [Confidentialité](./confidentialite.md)
