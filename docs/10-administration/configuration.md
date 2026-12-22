---
title: Configuration guidée
description: Paramètres › Configuration - régler l'organisation en répondant à des questions, en quatre parcours (Général, Tâches, Fichiers, Synco AI), avec un récapitulatif avant d'appliquer.
order: 1
group: Organisation
audience: [admin-org]
module: admin
keywords: [configuration, configurer, assistant, onboarding, premiers pas, questions, parcours, démarrer, mettre en place, nouvelle organisation, réglages rapides]
updated: 2026-12-22
---

# Configuration guidée

La page **Paramètres › Configuration** règle l'organisation par des questions simples (« Qui peut créer des
espaces ? »), au lieu de parcourir chaque page de paramètres. Elle sert surtout à la mise en place, et se refait à
tout moment. Elle s'ouvre aux membres qui ont au moins une des permissions **Paramètres généraux**, **Gérer les
membres**, **Rôles & permissions**, **Stockage & quotas** ou **Synco IA**.

![La page Configuration, avec trois repères numérotés](./captures/configuration-light.webp)
![La page Configuration, avec trois repères numérotés](./captures/configuration-dark.webp)

1. **Un parcours** et ce qu'il règle.
2. **Un parcours fait** : « Fait le … », avec **Revoir**.
3. **Commencer** un parcours. Un parcours entamé porte la mention **En cours** et le bouton **Reprendre** (par
   exemple « Reprendre · 3 sur 5 »).

## Les quatre parcours

| Parcours | Ce qu'il règle |
|---|---|
| **Général** | Nom, modules, invitations, espaces, salons, modération |
| **Tâches** | Qui crée, modifie, termine et supprime les tâches |
| **Fichiers** | Dépôt, rangement, suppression, suivi du stockage |
| **Synco AI** | Où tourne l'IA, recherche web, règles de l'agent |

Un parcours de module n'est proposé que si le module est dans le forfait ; sinon il affiche **Pas dans le forfait**.
Les modules sans parcours (Agenda, Tableau blanc) affichent **Rien à régler pour l'instant**.
Un parcours dont toutes les questions demandent des permissions que vous n'avez pas affiche **Droits manquants**.

## Répondre à un parcours

1. Cliquez sur **Commencer** (ou **Reprendre**, ou **Revoir**). Synco retient la question où vous vous êtes arrêté :
   **Reprendre** y revient.
2. Répondez à chaque question, puis **Suivant**. **Passer** laisse la question sans changement ; **Précédent**
   revient en arrière.
3. À la dernière question, **Voir le récapitulatif**.
4. Vérifiez les changements, puis cliquez sur **Appliquer les … réglages** (**Marquer comme fait** s'il n'y a
   rien à changer). **Revoir les réponses** revient aux questions.

Les réponses partent des réglages actuels : refaire un parcours ne change que ce que vous changez. Sous chaque
question, « Règle … » indique la page de paramètres concernée.

## Les questions

**Général**

- Comment s'appelle l'organisation ?
- De quoi votre équipe a-t-elle besoin ? (les modules)
- Comment vos membres vont-ils arriver ? **Plus tard**, **Un lien d'invitation** (valable 1, 7 ou 30 jours, pour
  10, 50 personnes ou sans limite) ou **Des invitations par e-mail**. Rien n'est envoyé avant le récapitulatif.
- Qui peut créer des espaces ?
- Qui peut créer des salons, publics ou privés ?
- Qui modère les messages ?
- Dans les salons vocaux, qui peut couper le micro des autres ou les déconnecter ?
- Qui voit les statistiques de toute l'organisation ?

**Tâches** : qui peut créer des tâches, modifier celles des autres, changer le statut de n'importe quelle tâche,
supprimer celles des autres, et voir le détail par personne dans les statistiques.

**Fichiers** : qui peut déposer des fichiers, ranger ceux des autres, supprimer ceux des autres, et suivre le
stockage.

**Synco AI** : où l'IA doit tourner, la réflexion par défaut (**Légère**, **Moyenne** ou **Poussée**), la recherche
sur internet, les fournisseurs privés des membres, jusqu'où l'agent agit seul (**Prudent**, **Équilibré** ou
**Libre**), la mémoire de l'agent et la transcription des appels.

## Ce que règlent les réponses

Les questions « Qui peut… » proposent en général **Tout le monde**, **Seulement les administrateurs** ou
**Personne**, avec l'option recommandée signalée. Elles règlent les permissions des rôles système **Membre** et
**Administrateur** (voir [Rôles et permissions](./roles-et-permissions.md)) :

- **Tout le monde** accorde la permission au rôle Membre ;
- **Seulement les administrateurs** l'accorde au rôle Administrateur seulement ;
- une permission retirée passe à **Non accordée**, jamais à **Interdite** : un rôle personnalisé peut toujours
  l'accorder.

Les questions sur Synco AI règlent les politiques de **Synco AI › Sécurité** (**Tout le monde**, **Personne**, ou
**Garder la liste actuelle** si une liste de personnes est déjà réglée) et les réglages de **Synco AI ›
Fournisseurs**.

Une question que vos permissions ne couvrent pas est verrouillée, avec la permission qui manque (« Demande la
permission « … » »). Vous ne pouvez pas non plus modifier un rôle de rang égal ou supérieur au vôtre.

## Le récapitulatif et le résultat

Le récapitulatif liste chaque changement, groupé par page de paramètres : la valeur actuelle et la nouvelle. Chaque
ligne mène à la page où elle se règle. Une ligne déjà à la bonne valeur n'est pas listée ; si rien ne change, Synco
l'indique (« Rien à changer : vos réglages correspondent déjà à vos réponses. »).

Après application, le résultat détaille ce qui a été appliqué, ligne par ligne. Si vous avez choisi un lien
d'invitation, il s'affiche sous **Lien d'invitation à partager**, avec **Copier**. **Retour à la configuration**
ramène à la liste des parcours, où le parcours porte la date à laquelle il a été fait.

## Voir aussi

- [Administrer l'organisation](./index.md)
- [Rôles et permissions](./roles-et-permissions.md)
- [Invitations](./invitations.md)
