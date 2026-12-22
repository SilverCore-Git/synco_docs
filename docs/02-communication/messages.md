---
title: Messages
description: Écrire dans un salon - mise en forme Markdown, mentions et références, emojis, pièces jointes, réponses, réactions, modification, suppression, transfert, épinglage et aperçus de liens.
order: 3
group: Écrire
audience: [membre]
module: socle
keywords: [message, écrire, envoyer, Markdown, gras, mention, "@", arobase, everyone, here, tout le monde, référence, emoji, réaction, répondre, réponse, modifier, supprimer, transférer, épingler, messages épinglés, pièce jointe, fichier, lien, aperçu de lien, copier le texte]
updated: 2026-12-22
---

# Messages

Dans un salon textuel, les messages sont chiffrés sur votre appareil avant d'être envoyés : le serveur ne stocke et ne
relaie que du contenu chiffré. Ce chapitre explique comment écrire, mettre en forme et gérer ses messages. Les
messages privés fonctionnent de la même façon (voir [Messages privés](./messages-prives.md)).

## Envoyer un message

Tapez votre message dans le champ **Envoyer un message...** en bas du salon.

- **Entrée** envoie le message.
- **Maj+Entrée** passe à la ligne.
- **Flèche haut**, dans un champ vide, reprend votre dernier message pour le modifier.

Le salon s'ouvre sur **C'est le début de l'histoire de ce thread.** tant que personne n'y a écrit.

Dans un salon en lecture seule, seuls les membres autorisés peuvent écrire (voir [Salons](./salons.md)).

## Mettre en forme

Les messages acceptent la syntaxe Markdown : `**gras**`, `*italique*`, `` `code` ``, blocs de code entre trois
accents graves, listes, citations avec `>` et liens.

## Mentionner, citer un salon, une tâche ou un fichier

Un caractère spécial ouvre une liste de suggestions, filtrée au fil de la frappe :

| Caractère | Suggestions |
|---|---|
| `@` | Les membres, les rôles, **Tout le monde** (`@everyone`) et **Membres en ligne** (`@here`) |
| `#` | Les salons |
| `!` | Les tâches |
| `&` | Les fichiers |

Choisissez avec les flèches, puis **Entrée** ou **Tab** ; **Échap** ferme la liste. Une mention prévient la personne
concernée, même si elle a mis le salon en sourdine. Un salon, une tâche ou un fichier cité s'affiche sous forme de carte
cliquable.

## Ajouter un emoji

Tapez `:` suivi de quelques lettres (par exemple `:sourire`) : Synco propose les emojis correspondants. Choisissez-en
un avec les flèches et **Entrée**.

## Joindre des fichiers

- Cliquez sur le bouton d'ajout de fichiers du champ de saisie ;
- ou faites glisser des fichiers sur la conversation : **Relâchez pour ajouter**.

Chaque fichier peut peser jusqu'à 10 Go, dans la limite du stockage de l'organisation. Les fichiers sont chiffrés de
bout en bout, comme les messages. Les images et vidéos s'affichent dans le message ; un clic les agrandit.

## Agir sur un message

Survolez un message pour afficher ses actions (sur téléphone, appuyez longuement).

![Des messages d'un salon, la barre d'actions d'un message affichée, avec cinq repères numérotés](./captures/actions-d-un-message-light.webp)
![Des messages d'un salon, la barre d'actions d'un message affichée, avec cinq repères numérotés](./captures/actions-d-un-message-dark.webp)

1. La barre d'actions du message survolé, de gauche à droite : **Copier le texte**, **Modifier**, **Répondre**,
   **Demander à Synco AI**, **Transférer**, **Réagir**, **Désépingler** (ici, le message est épinglé) et
   **Supprimer**. Chaque icône affiche son nom au survol.
2. Une réaction sous un message, avec le nombre de personnes qui l'ont ajoutée.
3. Le message cité par une réponse ; un clic dessus ramène au message d'origine.
4. L'épingle d'un message épinglé.
5. Un message de webhook : badge **BOT** et **Non chiffré**.

Les actions :

| Action | Ce qu'elle fait | Qui peut |
|---|---|---|
| **Copier le texte** | Copie le contenu du message. | Tous |
| **Répondre** | Cite le message dans votre réponse. | Tous |
| **Réagir** | Ajoute une réaction emoji sous le message. | Tous |
| **Modifier** | Change le texte ; le message affiche ensuite **(modifié)**. | L'auteur |
| **Transférer** | Envoie le message vers un autre salon ou une conversation privée. | Tous, sauf pour les messages de webhook |
| **Épingler** / **Désépingler** | Ajoute ou retire le message des messages épinglés du salon. | Rôles ayant **Épingler des messages** |
| **Demander à Synco AI** | Ouvre le dock Synco AI avec le message en contexte (voir [Le dock Synco AI](../03-synco-ai/dock-agent.md)). | Si le module Synco AI est activé |
| **Supprimer** | Efface le message pour tout le monde. | L'auteur |

> **Attention :** dans la version actuelle, le menu des messages ne permet de supprimer que ses propres messages, même
> pour un rôle ayant la permission **Supprimer les messages des autres**.

## Transférer un message

1. Choisissez **Transférer** dans les actions du message.
2. Dans la fenêtre **Transférer**, cherchez la destination : un salon, un space ou une personne.
3. Ajoutez si besoin un message (**Ajouter un message (optionnel)…**), puis cliquez sur **Envoyer**.

Le message transféré garde son auteur d'origine et un lien **Message transféré — voir l'original**.

## Retrouver les messages épinglés

Le bouton **Messages épinglés**, en haut du salon, ouvre la liste des messages épinglés. **Aller au message** affiche le
message dans la conversation. Un salon compte au plus 50 messages épinglés : au-delà, désépinglez-en un avant d'en
épingler un autre.

## Aperçus de liens

Un lien dans un message affiche un aperçu de la page (titre, image). Synco récupère cet aperçu par son propre serveur :
le site visité ne voit pas votre adresse.

## Les indications à côté d'un message

- **(modifié)** : le message a été modifié après son envoi.
- Une épingle : le message est épinglé.
- Un badge de webhook : le message vient d'un outil extérieur. Il n'est pas chiffré de bout en bout : son contenu est
  visible par le serveur.

## Que faire si la clé du salon a changé ?

Si Synco affiche **La clé de chiffrement de ce salon a été remplacée depuis votre dernière visite**, vos messages ne
partent pas tant que la situation n'est pas vérifiée. Vérifiez auprès d'un administrateur du salon, puis cliquez sur
**Accepter la nouvelle clé**.

## Voir aussi

- [Salons](./salons.md)
- [Messages privés](./messages-prives.md)
- [Notifications](../01-prise-en-main/notifications.md)
- [Sécurité : messages de salons](../securite/03-messages-salons-threads.md)
