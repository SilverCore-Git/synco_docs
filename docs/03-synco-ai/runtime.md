---
title: Runtime de l'organisation
description: Le runtime Synco AI auto-hébergé - à quoi il sert, l'appairer et le désappairer, vérifier son empreinte, régler la durée des délégations et la confirmation des outils, prérequis d'hébergement, et la passerelle Synco AI.
order: 12
group: Auto-héberger
audience: [admin-org, admin-instance]
module: ai
keywords: [runtime, auto-hébergé, serveur, appairer, appairage, code d'appairage, empreinte, désappairer, délégation, durée, politique du runtime, outils, Podman, TLS, tableau de bord, passerelle, gateway, Ollama]
updated: 2026-12-16
---

# Runtime de l'organisation

Le runtime est un serveur que l'organisation héberge elle-même : il fait tourner l'agent Synco AI même quand personne
n'a l'app ouverte. Chaque membre décide ensuite de lui confier ses clés. Le runtime détient ses propres clés :
l'organisation ne voit jamais le contenu des conversations, et Synco non plus. Les réglages sont dans **Paramètres ›
Synco AI › Runtime**, réservés aux membres ayant la permission **Synco IA**.

## Appairer un runtime

Une fois le runtime installé et démarré, il affiche son adresse, l'empreinte de sa clé et un code d'appairage.

1. Dans **Appairer un runtime**, saisissez l'**Adresse** du runtime et le **Code d'appairage**.
2. Cliquez sur **Vérifier le runtime**. Synco affiche l'empreinte que présente le runtime : comparez-la, caractère par
   caractère, avec celle affichée par le runtime.
3. Si elles sont identiques, cliquez sur **Appairer ce runtime**.

En appairant, vous certifiez ce runtime pour toute l'organisation avec votre clé de signature. Si le code ne correspond
pas à l'empreinte, rien n'est enregistré.

Une fois appairé, la page montre l'état du runtime (en ligne ou **Hors ligne**), l'empreinte de sa clé, si elle est
identique à celle épinglée sur cet appareil, et qui l'a certifié. Communiquez cette empreinte aux membres : ils la
comparent la première fois qu'ils confient leurs clés.

> **Attention :** si le runtime présente une autre empreinte que celle épinglée, Synco affiche les deux et refuse de
> continuer. Ne l'acceptez qu'après avoir vérifié que la clé du runtime a bien été renouvelée volontairement.

## Désappairer

**Désappairer** retire le runtime de l'organisation, après confirmation. Les conversations qui y tournaient reviennent
en local et Synco indique combien.

## Régler la politique du runtime

Dans **Politique du runtime** :

- **Autoriser le mode runtime dans l'organisation** : désactivé, aucune conversation ne peut tourner sur le runtime et
  les délégations sont refusées.
- **Durée maximale d'une délégation** : **1 heure**, **1 jour**, **7 jours** (par défaut) ou **30 jours**. Passé ce
  délai sans ouverture de l'app, le runtime perd l'accès aux clés du membre. La délégation se renouvelle à chaque
  ouverture.
- **Confirmation par outil, en l'absence de l'utilisateur** : pour chaque outil ajouté, **Demander** (par défaut),
  **Automatique** (exécuté sans demander) ou **Refuser** (interdit au runtime). Sans réglage, tous les outils demandent
  confirmation.

Qui peut utiliser le runtime se règle dans la page **Sécurité** (politique **Mode runtime**, personne par défaut ; voir
[Sécurité et fournisseurs des membres](./administration.md)).

## Héberger le runtime

Le runtime s'installe sur un serveur Linux de l'organisation, par le chemin officiel en conteneur Podman. Chaque
conversation y tourne dans un processus isolé, sans accès au disque ni au réseau ; seul le superviseur parle au
fournisseur d'IA et à Synco.

Points à retenir :

- un nom DNS et un **certificat TLS reconnu** sont obligatoires devant le runtime, y compris pour les téléphones (un
  certificat auto-signé ne fonctionne pas) ;
- un runtime limité au réseau interne n'est pas joignable hors de ce réseau : Synco ne relaie pas vers lui ;
- le runtime a son propre tableau de bord, protégé par mot de passe, qui montre les sessions (tokens, coût estimé,
  processeur, mémoire) sans aucun contenu de conversation ;
- les fournisseurs d'IA et le service de recherche web du runtime se configurent dans le runtime lui-même.

Le guide complet (prérequis, appairage, mises à jour, sauvegarde de la clé, désappairage) est fourni avec le runtime,
dans le dépôt **synco_ai_runtime** (`docs/deploiement.md`).

## La passerelle Synco AI

Sans runtime, une organisation peut aussi héberger la **Passerelle Synco AI** devant un Ollama qu'elle contrôle.
L'agent tourne alors dans le navigateur de chaque membre ; la passerelle relaie seulement le modèle. Elle se déclare
comme fournisseur dans **Paramètres › Synco AI › Fournisseurs** (voir
[Fournisseurs et modèles](./fournisseurs-et-modeles.md)). Contrairement au runtime, elle ne fait pas continuer l'agent
quand l'app est fermée. Son installation est décrite dans le dépôt **Synco_AI_Gateway**.

## Voir aussi

- [Mode runtime](./mode-runtime.md)
- [Sécurité et fournisseurs des membres](./administration.md)
- [Fournisseurs et modèles](./fournisseurs-et-modeles.md)
