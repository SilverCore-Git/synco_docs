---
title: Messages privés
description: Écrire en privé à un membre de l'organisation - ouvrir une conversation, joindre des fichiers, appeler, lancer une session éphémère et vérifier le code de sécurité de la conversation.
order: 4
group: Écrire
audience: [membre]
module: socle
keywords: [message privé, MP, DM, direct message, conversation privée, discussion privée, écrire à quelqu'un, code de sécurité, vérifier la clé, empreinte, appeler, notes, messages à soi-même]
updated: 2026-12-14
---

# Messages privés

Un message privé (MP) est une conversation à deux, hors des spaces. Il est chiffré de bout en bout : seuls vous et
votre correspondant pouvez le lire. Les messages privés font partie du socle : ils ne se désactivent pas.

## Ouvrir une conversation privée

1. Dans la Spacebar, cliquez sur **Messages privées**.
2. La barre latérale liste les membres de l'organisation, en commençant par ceux avec qui vous avez échangé
   récemment. Tapez un nom dans **Rechercher...** pour filtrer.
3. Cliquez sur un membre : la conversation s'ouvre.

Vous pouvez aussi ouvrir une conversation depuis la fiche de profil d'un membre, par exemple en cliquant sur son nom
dans la barre des membres, ou depuis la bulle de notification d'un message privé.

Sans conversation ouverte, la page affiche **Sélectionnez une discussion.**

## Écrire et gérer ses messages

Le champ de saisie (**Message @…**) fonctionne comme dans un salon : Markdown, mentions, emojis (bouton **Ajouter un
emoji** ou `:` suivi de quelques lettres), réponses, réactions, transfert. Voir [Messages](./messages.md).

Dans une conversation privée :

- **Modifier** et **Supprimer** ne concernent que vos propres messages ;
- les deux participants peuvent **Épingler** un message (50 au plus par conversation) ;
- un séparateur **Nouveaux messages** marque les messages arrivés depuis votre dernière lecture.

## Joindre des fichiers

Bouton d'ajout de fichiers ou glisser-déposer (**Relâchez pour ajouter**). Au plus 10 fichiers à la fois, de 10 Go
chacun au maximum. Les fichiers sont chiffrés comme les messages.

## Écrire à soi-même

Vous figurez dans la liste des membres : une conversation avec vous-même sert de bloc-notes chiffré. Ces notes et leurs
pièces jointes sont supprimées avec votre compte.

## Appeler depuis une conversation

En haut de la conversation :

- **Appeler** lance un appel vocal privé, en pair-à-pair (voir [Appels privés](./appels-prives.md)) ;
- le bouton de session éphémère (**Conversation P2P chiffrée de bout en bout.**) ouvre une discussion sans aucune
  conservation (voir [Sessions éphémères](./sessions-ephemeres.md)).

## Vérifier le code de sécurité d'une conversation

Le bouton **Code de sécurité**, en haut de la conversation, affiche un code de seize groupes. Vous et votre correspondant
voyez **le même**, si vos deux applications sont à jour.

1. Ouvrez tous les deux le **Code de sécurité** de votre conversation.
2. Lisez-le de vive voix, par téléphone ou en personne. Ne le comparez pas par message : c'est justement ce qu'il vérifie.
3. S'il est identique, cliquez sur **Codes identiques**. S'il est différent, ne validez pas.

Un code identique prouve que personne ne s'est glissé entre vous. Le vérifier est facultatif : faites-le pour les échanges
sensibles, ou quand Synco vous signale un changement.

### La clé de mon correspondant a changé

Une ligne **« … a changé de clé »** apparaît dans vos conversations communes quand Synco ne peut pas confirmer lui-même le
changement. Le plus souvent, la personne est repartie de zéro. Plus rarement, un tiers tente d'intercepter vos messages.

1. Cliquez sur **Vérifier**.
2. Comparez le code de vive voix avec la personne.
3. S'il est identique, cliquez sur **Codes identiques**. Vos échanges reprennent et ses messages masqués s'affichent.

En attendant, vos messages privés ne partent pas vers elle et aucune clé ne lui est transmise. Les autres membres du salon
continuent d'échanger normalement. La croix masque la ligne jusqu'à la prochaine ouverture de Synco ; la personne reste
listée dans **Paramètres › Sécurité**, **Contacts à vérifier**.

Un simple renouvellement de clés, ou le passage au nouveau chiffrement, n'affiche en général rien : Synco le vérifie seul.

### Je ne peux que lire cette conversation

**« Lecture seule pour le moment »** signifie que cet appareil attend une confirmation de la clé de la conversation. Elle
arrive quand votre correspondant, ou un autre de vos appareils, ouvre la conversation avec une version à jour de Synco.

Pour ne pas attendre, cliquez sur **Créer une nouvelle clé**. Vos anciens messages restent lisibles, sauf si vous êtes
reparti de zéro : ceux que vous ne pouviez plus lire le restent.

## Ce que les messages privés ne font pas

- Une conversation privée réunit exactement deux personnes : pour un groupe, utilisez un salon privé (voir
  [Salons](./salons.md)).
- La liste ne propose que les membres de l'organisation ouverte.

## Voir aussi

- [Messages](./messages.md)
- [Appels privés](./appels-prives.md)
- [Sessions éphémères](./sessions-ephemeres.md)
- [Sécurité : messages privés](../securite/04-messages-prives-dm.md)
