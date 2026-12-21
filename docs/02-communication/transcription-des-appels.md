---
title: Transcription des appels
description: Transcrire un appel de salon vocal chiffré - qui peut la lancer, l'accord de chacun, la reconnaissance vocale sur l'appareil, le panneau en direct, la pause, l'arrêt, le dossier enregistré dans les fichiers du space, qui le voit et comment il est supprimé.
order: 7
group: Parler
audience: [membre, admin-org]
module: socle
keywords: [transcription, transcrire, retranscription, compte rendu, sous-titres, speech to text, reconnaissance vocale, dictée, Whisper, langue de ma voix, accord, consentement, refuser, pause, terminer, Transcriptions d'appels, résumé d'appel, procès-verbal, notes de réunion]
updated: 2026-12-21
---

# Transcription des appels

La transcription met par écrit ce qui se dit dans un salon vocal chiffré. Chaque personne décide si sa voix est
transcrite, et sa voix est transcrite sur son propre appareil : aucun audio ne quitte l'appareil ni n'est conservé.
Le texte s'affiche en direct dans la barre de l'appel, puis il est rangé, chiffré de bout en bout, dans un dossier
réservé aux personnes présentes.

## Qui peut lancer une transcription ?

Tout membre présent dans l'appel peut lancer une transcription si quatre conditions sont réunies :

- l'organisation l'y autorise (politique **Transcription des appels**, ouverte à tout le monde par défaut) ;
- l'appel est chiffré de bout en bout (badge **Chiffré**) ;
- le salon vocal se trouve dans un space ;
- aucune autre transcription n'est en cours ou en cours d'enregistrement dans ce salon.

Sans l'autorisation ou sans le chiffrement, ou pendant une autre transcription, rien n'est proposé dans le menu **⋯**.
L'onglet **Transcription** de la barre de l'appel explique la raison, par exemple **Cet appel n'est pas chiffré de bout
en bout : il ne peut pas être transcrit.** Un salon vocal hors de tout space refuse le démarrage : **Impossible de
démarrer la transcription**.

La politique se règle dans **Paramètres › Synco AI › Sécurité**, par les membres ayant la permission **Synco IA** :
**Tout le monde**, **Personne** ou une liste de personnes (voir
[Sécurité et fournisseurs des membres](../03-synco-ai/administration.md)). Fermer la politique empêche de démarrer une
nouvelle transcription. Une transcription en cours continue jusqu'à son arrêt, et les dossiers déjà enregistrés restent
accessibles à leurs participants.

## Démarrer la transcription d'un appel

1. Rejoignez l'appel du salon vocal.
2. Ouvrez le menu **⋯** de l'en-tête du salon et choisissez **Transcrire l'appel**. Vous pouvez aussi ouvrir la barre
   de l'appel, onglet **Transcription**, et cliquer sur **Démarrer la transcription**.

La barre de l'appel s'ouvre sur l'onglet **Transcription** chez toutes les personnes présentes. Une pastille
**Transcription en cours** apparaît en haut de l'appel, et chacun reçoit la demande d'accord. Les personnes qui
arrivent ensuite voient la pastille et la demande dès leur arrivée, avant que leur voix soit captée.

## Accepter ou refuser que sa voix soit transcrite

Rien n'est transcrit pour vous tant que vous n'avez pas répondu. La carte **Transcrire votre voix ?** indique qui l'a
demandé et propose **Refuser** ou **Accepter**. Votre accord ne vaut que pour cet appel. La personne qui a démarré la
transcription doit elle aussi accepter pour que sa voix soit transcrite.

- **Langue de ma voix** : choisissez-la avant d'accepter. Sept langues sont proposées : **Français**, **English**,
  **Español**, **Deutsch**, **Italiano**, **Português**, **Nederlands**. Par défaut, c'est la langue de votre
  navigateur si elle est dans la liste, sinon le français. Le choix est gardé sur cet appareil pour les appels suivants,
  et peut être changé en cours d'appel dans la carte de votre voix, en haut de l'onglet **Transcription**.
- **Refuser** : votre voix n'est pas transcrite. Vous restez dans l'appel et vous aurez accès au dossier comme les
  autres participants. Les autres vous voient **non transcrit**.
- **Changer d'avis** : en cours d'appel, le bouton **Pause** de la carte de votre voix arrête de transcrire votre voix
  (les autres vous voient alors **non transcrit**) ; **Activer** la transcrit de nouveau.

## Où se fait la reconnaissance vocale ?

Sur votre appareil, dans l'application. Synco n'utilise aucun service de transcription en ligne, et il n'y a pas de
repli vers un serveur.

- Au premier accord, l'appareil télécharge le modèle de reconnaissance vocale (Whisper) depuis Hugging Face, dans une
  version figée. La carte affiche **Préparation de votre voix** et une barre de progression. Le modèle reste ensuite
  sur l'appareil : **Téléchargé une fois, il reste sur cet appareil**. Rien n'est téléchargé tant que vous n'avez pas
  accepté.
- Avec une carte graphique utilisable par le navigateur (WebGPU), l'appareil utilise **Whisper small, WebGPU** ; sinon
  **Whisper base, WASM**, plus léger, par exemple dans Firefox sous Linux.
- Un test de l'appareil (**Test de votre appareil…**) mesure sa vitesse au premier usage ; le résultat est gardé
  30 jours. Un appareil rapide affiche un brouillon de la phrase pendant que vous parlez. Un appareil plus lent
  n'envoie que les phrases terminées. Un appareil trop lent ne transcrit pas : la carte affiche **Votre appareil ne
  peut pas transcrire** et les autres vous voient **non transcrit (appareil)**.
- Seule votre voix captée par votre micro est transcrite. Micro coupé, rien n'est transcrit. Les silences sont ignorés,
  et les textes que le modèle invente sur du bruit (« Sous-titrage… », « Musique ») sont écartés.

## Suivre la transcription en direct

La barre de l'appel s'ouvre et se ferme avec son bouton dans l'en-tête du salon (**Afficher la barre de l'appel** /
**Masquer la barre de l'appel**). Sur un petit écran, elle monte du bas de l'écran. Son onglet **Transcription**
contient :

- la carte de votre voix : son état (**Votre voix est transcrite**, avec le modèle utilisé) et la **Langue de ma voix** ;
- le fil : nom, heure et texte de chaque phrase. Le brouillon d'une phrase s'affiche en gris et en italique, puis la
  phrase définitive le remplace ;
- **Rechercher**, pour n'afficher que les phrases qui contiennent un mot, surligné, et **Copier le texte**, qui copie
  toutes les phrases définitives.

Le fil défile tout seul. Si vous remontez, il s'arrête ; le bouton **Revenir au direct** (ou **N nouvelles phrases**)
vous ramène en bas. Une personne qui arrive en cours d'appel charge les phrases déjà dites, puis suit le direct.

## Voir qui est transcrit

Pendant une transcription, chaque participant porte un état, sur sa vignette dans l'appel et dans l'onglet
**Participants** de la barre de l'appel :

| État | Signification |
|---|---|
| **transcrit** | Sa voix est transcrite sur son appareil. |
| **en attente** | N'a pas encore répondu à la demande d'accord. |
| **non transcrit** | A refusé, ou a mis sa voix en pause. |
| **non transcrit (appareil)** | Son appareil ne peut pas transcrire sa voix. |

Un clic sur la pastille **Transcription en cours** affiche qui l'a démarrée et le nombre de personnes dans chaque état.
Les états disparaissent pendant une pause, puisque personne n'est transcrit.

## Mettre en pause, reprendre ou terminer

Réservé à la personne qui a démarré la transcription et au créateur du salon. Les boutons sont dans la pastille en haut
de l'appel et au bas de l'onglet **Transcription**.

- **Pause** arrête la transcription pour tout l'appel. La pastille affiche **Transcription en pause**. Les accords
  donnés restent valables.
- **Reprendre** relance la même transcription : les phrases suivantes s'ajoutent au même fil.
- **Terminer** arrête la transcription et lance l'enregistrement dans les fichiers.

La transcription s'arrête aussi toute seule quand la dernière personne quitte l'appel, et au plus tard environ 4 heures
après son démarrage (le serveur vérifie toutes les 5 minutes). Une fois l'enregistrement fini, **Nouvelle transcription** en démarre une autre dans le même appel.

## La fin d'une transcription

Après l'arrêt, la pastille affiche **Enregistrement de la transcription**. Un appareil participant écrit le dossier :
celui de la personne qui a démarré la transcription si elle est encore là, sinon celui d'une autre personne présente.
Si cet appareil disparaît, un autre reprend l'écriture après 5 minutes. Si plus personne n'est connecté, l'écriture se
fait quand un participant revient dans l'appel du salon.

Quand le dossier est enregistré, la fenêtre **Transcription terminée** s'ouvre chez les participants encore connectés,
même si la barre de l'appel est fermée. Elle rappelle le salon, le jour et les horaires, et affiche la **Durée**, le
nombre de **Participants** et de **Voix transcrites**. **Ouvrir** affiche le dossier dans les fichiers du space ;
**Résumer et extraire les tâches** le confie à Synco AI.

Si l'enregistrement échoue, la pastille affiche **Transcription non enregistrée** : cliquez sur **Réessayer**.

> **Attention :** l'enregistrement passe par les fichiers du space. Si le module Fichiers est désactivé, le dossier ne
> peut pas être enregistré. La première transcription d'un space crée aussi le dossier **Transcriptions d'appels** :
> l'appareil qui l'écrit doit appartenir à une personne ayant **Déposer des fichiers** dans ce space.

## Les transcriptions précédentes

Dans l'onglet **Transcription**, le sélecteur **En cours** / **Précédentes** apparaît dès qu'il existe une transcription
enregistrée de ce salon à laquelle vous avez participé. **Précédentes** liste ces transcriptions, parmi les 50 dernières
du salon, avec leur date, leur durée et qui les a démarrées, et propose **Ouvrir** et **Résumer et extraire les
tâches**. Une transcription marquée **Perdue** n'a jamais été enregistrée : aucun appareil n'est revenu l'écrire, et
ses phrases ont été supprimées après 30 jours.

## Synco AI pendant l'appel

L'onglet **Synco AI** de la barre de l'appel ouvre une conversation propre à cet appel. À chaque question, elle reçoit
la liste des participants et, si une transcription a lieu, les phrases déjà transcrites. Les suggestions changent selon
le cas : **Résumer l'appel jusqu'ici**, **Lister les décisions et les tâches**, **Qu'est-ce que j'ai manqué ?** avec
une transcription ; **Préparer l'ordre du jour** et **Qui participe ?** sans. Le texte transcrit part avec votre
question chez le fournisseur d'IA de la conversation (voir [Confidentialité](../03-synco-ai/confidentialite.md)).

**Résumer et extraire les tâches** ouvre une conversation Synco AI avec le fichier **Transcription complète.md** joint
et une consigne prête. Les tâches proposées passent par la validation habituelle : rien n'est créé sans votre accord
(voir [Actions et validation](../03-synco-ai/actions-et-validation.md)).

## Où est rangée la transcription ?

Dans les fichiers du space du salon : le dossier **Transcriptions d'appels** contient un dossier par salon, à son nom,
qui contient un dossier par appel transcrit, nommé par exemple
`Transcription de l'appel — Réunion — 15-12-2026, 10h42 → 11h17 (35 min)`. Ce dossier d'appel contient, au format
Markdown :

- **Informations de l'appel.md** : salon, date, début, fin, durée, qui a démarré et arrêté la transcription, le nombre
  de répliques et les éventuels trous, puis chaque participant avec ses heures d'arrivée et de départ, son état
  (transcrit, a refusé, pas de réponse, appareil incapable), le modèle et la langue utilisés ;
- **Transcription complète.md** : toutes les phrases, dans l'ordre, sous la forme `**[10:42:13] Nom** : texte` ;
- **Transcription — Nom.md** : un fichier par personne transcrite à la fin de l'appel, avec ses seules phrases.

Un **Trou de transcription** apparaît quand des phrases n'ont pas pu être envoyées pendant plus de 5 minutes, par
exemple pendant un renouvellement de la clé du salon.

## Qui voit le dossier, et comment le supprimer ?

Le dossier est réservé aux personnes présentes pendant la transcription, qu'elles aient accepté, refusé ou pas répondu,
et qui sont toujours membres du salon. Les autres membres du space ne le voient pas, propriétaire de l'organisation
compris. Le dossier **Transcriptions d'appels** et les dossiers au nom des salons gardent les droits ordinaires du
space.

- **Chiffrement** : les fichiers sont chiffrés de bout en bout avec la clé du salon. Le nom du dossier (salon, date,
  horaires) est chiffré sur le serveur, mais Synco peut le lire.
- **Droits** : chaque participant peut lire les fichiers, en ajouter, en supprimer, et supprimer le dossier entier. Un
  membre retiré du salon perd l'accès.
- **Durée** : le dossier n'expire pas. Il reste jusqu'à ce qu'un participant le supprime, ou jusqu'à la suppression du
  salon, qui efface le dossier avec tout son contenu.
- **Supprimer son fichier personnel** ne retire pas vos phrases de **Transcription complète.md**.

Pendant l'appel, les phrases définitives sont gardées chiffrées sur le serveur, illisibles par lui, pour les personnes
qui arrivent et pour l'écriture du dossier. Elles sont supprimées dès que le dossier est enregistré, et au plus tard
après 30 jours. Les brouillons ne sont jamais conservés.

## Les limites

- 200 participants au plus par transcription, et 20 000 phrases au plus.
- Une seule transcription à la fois par salon.
- Une salle avec un seul micro pour plusieurs personnes donne un seul nom pour toutes les voix.
- Sans casque, la voix d'une autre personne captée par votre micro peut être transcrite en double, sous votre nom.

## Ce que la transcription ne fait pas

- Elle n'enregistre pas l'audio, nulle part.
- Elle ne transcrit pas la voix d'une personne qui n'a pas accepté.
- Elle ne fonctionne pas dans un salon non chiffré, dans un appel privé, ni pour un invité extérieur.
- Elle ne traduit pas : chaque phrase reste dans la langue de la personne qui parle.
- Elle ne propose aucun réglage de moteur ni de durée de conservation à l'organisation.

## Voir aussi

- [Salons vocaux](./salons-vocaux.md)
- [Sécurité et fournisseurs des membres](../03-synco-ai/administration.md)
- [Le dock Synco AI](../03-synco-ai/dock-agent.md)
- [Sécurité : salons vocaux](../securite/07-salons-vocaux-livekit.md)
