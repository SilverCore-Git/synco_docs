---
title: Compte et connexion
description: Se connecter à Synco sur le web, l'application de bureau et le mobile, changer son mot de passe ou son adresse e-mail, se déconnecter et supprimer son compte.
order: 2
group: Démarrer
audience: [membre]
module: socle
keywords: [connexion, se connecter, login, identifiant, mot de passe, changer de mot de passe, e-mail, déconnexion, se déconnecter, supprimer mon compte, suppression de compte, application de bureau, navigateur]
updated: 2026-12-14
---

# Compte et connexion

Votre compte Synco est identifié par votre adresse e-mail : c'est elle qui sert d'identifiant de connexion. Ce
chapitre explique comment vous connecter selon l'application utilisée, gérer votre mot de passe, vous déconnecter et
supprimer votre compte.

## Se connecter depuis le navigateur

Sur le web, Synco vous redirige vers sa page de connexion dès que vous n'avez pas de session ouverte. Saisissez votre
adresse e-mail et votre mot de passe : vous revenez ensuite dans Synco, sur la page **Sélectionnez votre
organisation**.

Juste après la connexion, Synco vous demande d'ouvrir vos messages chiffrés sur cet appareil : voir
[Chiffrement : première configuration](./chiffrement-premiere-config.md).

## Se connecter depuis l'application de bureau

L'application de bureau ne vous demande jamais votre mot de passe dans sa propre fenêtre : la connexion se fait dans
votre navigateur habituel.

1. Dans l'application, cliquez sur **Continuer dans le navigateur**.
2. Un onglet de votre navigateur s'ouvre. Connectez-vous dans cet onglet.
3. L'application reprend la main et s'ouvre sur vos organisations.

Pendant l'attente, l'écran suit les trois étapes : **Votre navigateur s'ouvre**, **Vous vous connectez**, **Synco
s'ouvre ici**. Le bouton **Annuler** (ou la touche Échap) arrête l'attente.

Si vous fermez l'onglet avant la fin, l'application affiche **La connexion n'a pas abouti. Le navigateur a peut-être
été fermé avant la fin.** Cliquez sur **Réessayer**.

### Utiliser un autre compte sur l'application de bureau

Quand elle vous reconnaît, l'application de bureau vous accueille par votre prénom (**Bon retour, …**). Pour vous
connecter avec un autre compte, cliquez sur **Ce n'est pas vous ? Utiliser un autre compte** avant de continuer.

L'application garde votre session d'une ouverture à l'autre dans le trousseau sécurisé de l'ordinateur : vous n'avez
pas à vous reconnecter à chaque lancement.

## Se connecter depuis l'application mobile

Sur Android et iOS, la page de connexion s'ouvre dans le navigateur du téléphone, puis l'application reprend la main.
Comme sur le bureau, la session est ensuite conservée dans le stockage sécurisé du téléphone.

## Changer son mot de passe

Ouvrez **Paramètres › Sécurité**, section **Mot de passe**.

1. Saisissez votre **Mot de passe actuel**.
2. Saisissez le **Nouveau mot de passe** : au moins 8 caractères.
3. Recopiez-le dans **Confirmer le nouveau mot de passe**.
4. Validez.

Une fois le mot de passe modifié, Synco affiche **Mot de passe modifié. Veuillez vous reconnecter.** : reconnectez-vous
avec le nouveau mot de passe.

## Changer son adresse e-mail

L'adresse se modifie dans **Paramètres › Mon profil**, champ **Adresse Email**. Le changement est immédiat : la
nouvelle adresse devient aussi votre identifiant de connexion, et une alerte est envoyée à l'ancienne adresse.

## Se déconnecter

Sur la page de sélection des organisations, cliquez sur votre photo en haut à droite, puis sur **Déconnexion**.

La déconnexion ferme votre session sur cet appareil et efface ce que Synco y gardait pour vous : la session, les clés
déverrouillées en mémoire et les préférences liées à votre compte. Au prochain lancement, vous devrez vous reconnecter
puis ouvrir de nouveau vos messages chiffrés. C'est le comportement attendu sur un ordinateur partagé.

## Supprimer son compte

La suppression du compte est définitive. Elle se lance depuis le menu de votre photo, sur la page de sélection des
organisations (**Supprimer mon compte**), ou depuis **Paramètres › Sécurité**, section **Supprimer mon compte**.

La page de suppression liste ce qui sera effacé et ce qui restera.

**Ce qui est supprimé :**

- votre identifiant de connexion et votre mot de passe ;
- votre profil : nom, photo, poste, description ;
- vos appareils, clés de chiffrement et code PIN ;
- vos notifications et préférences ;
- vos conversations avec l'assistant IA ;
- vos notes (messages envoyés à vous-même) et leurs pièces jointes ;
- vos rappels, partages d'agenda et agendas externes connectés ;
- vos tickets d'aide et support ;
- les liens de partage publics que vous avez créés, qui sont révoqués.

**Ce qui reste dans les organisations :** vos messages dans les salons, vos messages privés échangés avec d'autres
membres, les fichiers et dossiers que vous avez déposés, les tâches, listes et événements que vous avez créés, et les
webhooks que vous avez configurés. Ces contenus appartiennent aussi aux autres membres : ils s'affichent ensuite sous
le nom **Utilisateur supprimé**.

Pour confirmer :

1. Saisissez votre **Mot de passe**.
2. Cochez **Je comprends que la suppression de mon compte est définitive et ne peut pas être annulée.**
3. Cliquez sur **Supprimer définitivement mon compte**.

### Pourquoi la suppression de mon compte est-elle impossible ?

La page affiche **Suppression impossible pour l'instant** dans deux cas :

- **Vous êtes propriétaire d'une ou plusieurs organisations.** Transférez-en la propriété à un autre membre ou
  supprimez-les d'abord. La page donne un lien vers les réglages de chaque organisation concernée.
- **Votre compte est le compte super-administrateur de l'instance.** Il ne peut pas être supprimé.

## Voir aussi

- [Chiffrement : première configuration](./chiffrement-premiere-config.md)
- [Appareils et sécurité](./appareils-et-securite.md)
- [Mes données](./mes-donnees.md)
- [Applications web, bureau et mobile](./applications.md)
