---
title: Sécurité et fournisseurs des membres
description: Choisir qui peut utiliser les fonctions sensibles de Synco AI (mode autonome, mode runtime, Toujours accepter, accès web, sous-agents, mémoire, fournisseurs privés) et la transcription des appels, le journal des politiques, et gérer les fournisseurs ajoutés par les membres.
order: 11
group: Administrer
audience: [admin-org]
module: ai
keywords: [sécurité Synco AI, politiques, qui peut, autoriser, interdire, mode autonome, mode runtime, toujours accepter, accès web, sous-agents, mémoire, fournisseurs privés, transcription des appels, bloquer, journal, audit, liste de membres]
updated: 2026-12-21
---

# Sécurité et fournisseurs des membres

Certaines fonctions de Synco AI sont pratiques mais moins sûres. Les administrateurs choisissent qui peut les
utiliser ; chaque personne autorisée les active ensuite elle-même, après un avertissement. Réservé aux membres ayant la
permission **Synco IA**. La page est dans **Paramètres › Synco AI › Sécurité**. Elle règle aussi qui peut démarrer la
transcription des appels vocaux, une fonction du socle qui ne dépend pas de Synco AI.

## Les politiques

| Politique | Ce qu'elle permet | Par défaut |
|---|---|---|
| **Mode autonome** | L'agent crée des salons chiffrés sans plan à valider. Un message piégé pourrait lui faire créer un salon non voulu. | Personne |
| **Mode runtime** | Confier ses clés au runtime de l'organisation pour que l'agent continue de travailler quand l'app est fermée. | Personne |
| **« Toujours accepter » une action** | Ne plus demander pour une action déjà acceptée. Jamais possible pour une suppression ou un envoi hors de Synco. | Tout le monde |
| **Accès web de l'agent** | L'agent cherche sur internet et lit des pages publiques. Une page lue peut contenir des consignes piégées. | Personne |
| **Sous-agents** | L'agent confie des sous-tâches à d'autres instances de lui-même. | Personne |
| **Mémoire de l'agent** | L'agent garde des souvenirs chiffrés d'une conversation à l'autre. | Personne |
| **Fournisseurs IA privés** | Un membre branche sa propre clé ou son propre serveur IA ; ses conversations partent chez ce fournisseur, hors de votre choix. | Personne |
| **Transcription des appels** | Démarrer la transcription d'un appel dans un salon vocal chiffré. Chacun accepte ou refuse pour sa voix ; la transcription se fait sur son appareil et aucun audio n'est envoyé ni conservé (voir [Transcription des appels](../02-communication/transcription-des-appels.md)). | Tout le monde |

## Choisir qui peut utiliser une fonction

Pour chaque politique, trois choix :

- **Tout le monde** ;
- **Personne** ;
- **Personne sauf…** : seulement les personnes choisies. Cherchez-les par leur nom dans la liste ; pour passer en liste,
  choisissez au plus 100 personnes d'un coup, vous pourrez en ajouter ensuite. Une liste vide équivaut à « Personne ».

Avant l'enregistrement, Synco annonce combien de personnes perdent la fonction, et ce qui leur arrive :

- **Mode autonome** : leurs conversations reprennent en mode plan ;
- **Mode runtime** : leurs conversations reviennent en local et leur délégation est révoquée ;
- **« Toujours accepter »** : leurs « Toujours accepter » cessent de s'appliquer ;
- **Accès web** : l'agent ne cherche plus sur internet pour elles, une recherche en cours est coupée ;
- **Sous-agents** : leurs sous-tâches en cours sont arrêtées ;
- **Mémoire** : l'agent ne se souvient plus de rien pour elles ;
- **Fournisseurs IA privés** : leurs fournisseurs privés sont retirés et leurs clés effacées ;
- **Transcription des appels** : elles ne peuvent plus démarrer de transcription d'appel ; une transcription en cours
  continue jusqu'à son arrêt, et les dossiers déjà enregistrés restent accessibles à leurs participants.

Ouvrir l'**Accès web** revient à accepter comme sous-traitant de l'organisation le service qui reçoit les recherches :
celui relié dans **Recherche sur le web** (voir [Fournisseurs et modèles](./fournisseurs-et-modeles.md)), ou celui du
runtime s'il y en a un.

## Le journal des politiques

Chaque changement est inscrit au journal, gardé un an : qui a changé quel mode, qui a été ajouté ou retiré d'une
liste, qui a activé ou désactivé une fonction pour lui-même. **Voir le journal** l'affiche.

## Les fournisseurs des membres

La page **Paramètres › Synco AI › Fournisseurs des membres** reprend la politique **Fournisseurs IA privés** et liste
les **Fournisseurs ajoutés** par les membres. Vous voyez qui a ajouté quoi, jamais la clé ni l'usage.

- Filtrez par type de fournisseur ou cherchez un membre.
- **Bloquer** interdit aussitôt un fournisseur et efface sa clé. Le membre voit seulement qu'il est interdit par
  l'administrateur et peut le supprimer ; si vous le débloquez (**Débloquer**), il devra ressaisir sa clé.

Les types qu'un membre peut ajouter se choisissent dans **Fournisseurs** (voir
[Fournisseurs et modèles](./fournisseurs-et-modeles.md#fournisseurs-prives-des-membres)).

## Voir aussi

- [Fournisseurs et modèles](./fournisseurs-et-modeles.md)
- [Runtime de l'organisation](./runtime.md)
- [Mode runtime](./mode-runtime.md)
- [Transcription des appels](../02-communication/transcription-des-appels.md)
