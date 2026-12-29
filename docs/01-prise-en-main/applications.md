---
title: Applications web, bureau et mobile
description: Utiliser Synco dans le navigateur, avec l'application de bureau (Windows, macOS, Linux) ou l'application Android, où les trouver et comment elles se mettent à jour.
order: 11
group: Aide
audience: [membre]
module: socle
keywords: [application, app, bureau, desktop, Windows, macOS, Mac, Linux, AppImage, MSI, DMG, Android, APK, mobile, téléphone, navigateur, web, mise à jour, version, installer, télécharger]
updated: 2026-12-29
---

# Applications web, bureau et mobile

Synco s'utilise dans un navigateur, avec l'application de bureau ou avec l'application Android. Le compte, les
organisations et les messages sont les mêmes partout ; seuls le verrou de vos messages et quelques fonctions propres
à chaque plateforme changent.

## Quelle application choisir ?

| Application | Plateformes | Particularités |
|---|---|---|
| Web | Navigateur récent | Aucune installation. Verrou des messages : passkey, Synco Extension ou code PIN local. |
| Bureau | Windows, macOS, Linux | Onglets, barre de titre propre, connexion par le navigateur, clés dans le trousseau du système, mises à jour automatiques, statut Discord. |
| Android | Téléphones Android | Clés protégées par l'empreinte ou le code du téléphone, notifications push. |

Sur chaque nouvel appareil, il faut autoriser l'accès à vos messages chiffrés depuis un appareil déjà connecté ou avec
un accès de secours : voir [Activer le chiffrement et ouvrir ses messages](./chiffrement-premiere-config.md).

## Où trouver les applications ?

Chaque version de Synco est publiée sur la page des versions du projet :
[github.com/SilverCore-Git/synco_app/releases](https://github.com/SilverCore-Git/synco_app/releases). Elle contient :

- **Windows** : un installeur `.msi` ;
- **Linux** : une `AppImage` ;
- **macOS** : une image disque `.dmg`, universelle (Apple Silicon et Intel) ;
- **Android** : un fichier `.apk`.

Votre organisation peut aussi vous indiquer l'adresse de son application web et ses propres consignes d'installation.

### Ouvrir l'application sur macOS pour la première fois

L'application macOS n'est pas notarisée par Apple. Au premier lancement, macOS (Gatekeeper) demande donc une
autorisation avant de l'ouvrir : accordez-la une fois, les lancements suivants se font normalement.

## Comment l'application de bureau se met-elle à jour ?

L'application de bureau cherche une nouvelle version 15 secondes après son lancement, puis toutes les 6 heures.

Quand une version est disponible, une carte **Synco … est disponible** apparaît :

- **Mettre à jour** télécharge et installe la version, puis l'application redémarre d'elle-même ;
- **Plus tard** masque la proposition pour cette version jusqu'au prochain lancement.

Si l'installation échoue, Synco affiche **La mise à jour a échoué** : vérifiez votre connexion, puis cliquez sur
**Réessayer**.

## Mettre à jour Synco sur le web

Dans un navigateur, recharger la page charge la dernière version publiée par votre organisation. Si la version
affichée est trop ancienne, Synco l'indique par un bandeau **Mettez Synco à jour** : certains messages de l'agent
s'affichent alors en texte simple. Cliquez sur **Recharger l'app**.

Sur toutes les applications, une version trop ancienne peut aussi être refusée : Synco affiche alors un écran **Mettez
Synco à jour** qu'on ne peut pas fermer (voir [Dépannage](./depannage.md#ma-version-n-est-plus-acceptee)).

## Connaître sa version

La version de l'application (**Synco v…**) est affichée sous la liste des onglets de la fenêtre **Paramètres**.

Appuyer sept fois de suite sur ce numéro ouvre la vue **Développeur**, qui affiche aussi la version de l'API, l'état
des services vus depuis l'appareil et la version de la documentation embarquée.

## Fonctions propres à certaines applications

- **Onglets**, **statut Discord**, connexion par le navigateur et trousseau du système : application de bureau
  seulement (voir [Se repérer dans l'interface](./interface.md)).
- **Passage en « Absent » après une minute en arrière-plan** : application mobile seulement.
- **Synco Extension** : navigateurs seulement.

## Voir aussi

- [Compte et connexion](./compte-et-connexion.md)
- [Activer le chiffrement et ouvrir ses messages](./chiffrement-premiere-config.md)
- [Dépannage](./depannage.md)
