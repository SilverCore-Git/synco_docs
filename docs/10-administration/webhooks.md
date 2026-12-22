---
title: Webhooks
description: Paramètres › Webhooks - créer un webhook pour qu'un outil externe poste dans un salon, régler son salon, ses contenus, sa signature et son chiffrement, le tester, le mettre en pause, et comprendre les envois refusés.
order: 20
group: Intégrations
audience: [admin-org]
module: admin
keywords: [webhook, intégration, bot, API, automatisation, alertes, GitHub, Grafana, synco_wh, signature, HMAC, secret, adresse, URL, chiffrement, envois refusés, pause]
updated: 2026-12-22
---

# Webhooks

Un webhook donne à un outil externe (GitHub, Grafana, un script maison…) une adresse où envoyer des messages, qui
s'affichent dans un salon de Synco sous le nom et la photo du webhook. La page **Paramètres › Webhooks** les crée et
les gère pour toute l'organisation. Réservée aux membres ayant la permission **Webhooks**.

![La page Webhooks, avec quatre repères numérotés](./captures/webhooks-light.webp)
![La page Webhooks, avec quatre repères numérotés](./captures/webhooks-dark.webp)

1. **Nouveau webhook**.
2. **Les envois refusés** des derniers jours, quand il y en a.
3. **Les onglets**, la recherche et le filtre par space.
4. **Un webhook** : son salon, son état, ses messages et son dernier message.

## Créer un webhook

1. Cliquez sur **Nouveau webhook**.
2. Donnez-lui un **Nom** (par exemple « Alertes Grafana ») : c'est le nom affiché sur ses messages.
3. Choisissez le **Salon** où il postera : d'abord le space, puis un salon texte.
4. Répondez à **Qui enverra ?** :
   - **Un outil** (GitHub, Grafana…) : ces outils ne signent pas leurs envois, la signature n'est pas exigée ;
   - **Notre code** (`synco_wh` ou autre) : chaque envoi doit être signé avec le secret du webhook.
5. Validez.

Le webhook apparaît, déplié, avec son **Adresse**, à coller dans l'outil. Pour **Notre code**, le **Secret**
s'affiche une seule fois : « Copiez-le, il ne sera plus affiché. ». **Copier pour synco_wh** copie l'adresse et le
secret au format attendu par la librairie `synco_wh` (`SYNCO_WEBHOOK_URL` et `SYNCO_WEBHOOK_SECRET`).

## Régler un webhook

Cliquez sur la ligne d'un webhook pour la déplier et voir ses réglages. Seul son créateur le modifie ; les autres le
voient en **Lecture seule**.

| Réglage | Rôle |
|---|---|
| **Nom**, **Photo** | Ce qui s'affiche sur ses messages. L'**Aperçu** montre le rendu dans le salon. |
| **Note** | Facultative : à quoi sert le webhook, pour l'équipe. |
| **Salon** | Le salon où il poste. |
| **Contenus** | Ce qu'il peut poster : **Du texte**, **Des cartes** (encarts avec titre, couleur et champs), au moins l'un des deux. |
| **Adresse** | L'adresse d'envoi, visible par son créateur seulement. |
| **Signature** | **Exigée** : tout envoi non signé avec le secret est refusé. **Non exigée** : n'importe qui ayant l'adresse peut poster. |
| **Chiffrement** | **Activé** : l'outil doit chiffrer ses envois avec la clé publique du webhook (**Copier la clé publique**). Seulement pour un outil qui sait le faire. |

**Remplacer…** crée une nouvelle adresse et un nouveau secret, après confirmation : les anciens cessent aussitôt de
fonctionner, et l'outil ne pourra plus poster tant que vous ne lui aurez pas donné les nouveaux.

## Tester, mettre en pause, supprimer

- **Tester** poste un vrai message dans le salon (« Message de test envoyé depuis Synco. »).
- **Pause** arrête de publier ce que l'outil envoie ; **Réactiver** reprend. Les envois reçus pendant la pause sont
  refusés.
- **Supprimer** supprime le webhook, après confirmation ; son adresse cesse de fonctionner.

Les compteurs du webhook déplié donnent les messages **Reçus** sur 7 jours, les envois **Refusés** et les **Échecs** sur
30 jours.

## Lire la liste des webhooks

Les onglets **Tous**, **Actifs**, **En pause** et **Les miens** trient la liste ; **Rechercher un webhook** et le
filtre par space la réduisent. Chaque ligne indique le salon (**Poste dans**), l'**État** (**Actif**, **En pause**,
**Refusé** ou **Limité**), le nombre de **Messages** depuis la création et le **Dernier message** (**Jamais** s'il
n'a rien posté).

## Comprendre les envois refusés

Quand un webhook a refusé des envois récemment, un encart en haut de la page le signale, avec la raison et un bouton
**Ouvrir**. Les raisons :

| Raison | Que faire |
|---|---|
| sans signature | L'outil ne signe pas, et le webhook exige une signature : passez la **Signature** à **Non exigée** (bouton **Ne plus exiger la signature**), ou faites signer l'outil. |
| signature fausse | L'outil signe avec un autre secret : donnez-lui le secret actuel, ou remplacez l'adresse. |
| adresse périmée | L'outil utilise une ancienne adresse : collez-lui l'adresse actuelle. |
| webhook en pause | Le webhook était en pause. |
| contenu non permis | L'outil envoie des cartes ou des fichiers que le webhook n'a pas le droit de poster : ajustez les **Contenus**. |
| autre salon demandé | L'outil demande à poster dans un autre salon que celui du webhook. |
| salon indisponible | Le salon a été supprimé, ou le créateur du webhook n'y a plus accès. |
| message illisible | Le message chiffré n'a pas pu être déchiffré avec la clé du webhook. |

## Voir aussi

- [Espaces et catégories](../02-communication/espaces-et-categories.md) : l'onglet **Webhooks** des paramètres d'un
  space
- [Messages](../02-communication/messages.md)
