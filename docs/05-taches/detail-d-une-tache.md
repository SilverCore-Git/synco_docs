---
title: Le détail d'une tâche
description: Le panneau d'une tâche en bas à droite de l'écran - modifier un champ, enregistrement automatique, description, fichiers joints et liés, sous-tâches, déplacer une tâche vers un autre space, plusieurs panneaux ouverts.
order: 3
group: Utiliser
audience: [membre]
module: todo
keywords: [panneau, détail, ouvrir une tâche, modifier une tâche, renommer, enregistrement automatique, enregistré, statut, échéance, assigner, désassigner, fichiers, pièce jointe, lier un fichier, sous-tâches, checklist, déplacer, changer de space, Général, réduire, fermer, Échap, Maj+Échap, Ctrl+clic]
updated: 2026-12-21
---

# Le détail d'une tâche

Cliquer sur une tâche ouvre son panneau en bas à droite de l'écran. On y modifie la tâche champ par champ, on y
gère ses fichiers et ses sous-tâches. Le panneau reste ouvert quand vous changez de page. Pour modifier une tâche,
il faut en être le créateur ou un assigné, ou avoir les permissions décrites dans
[Droits sur les tâches](./droits-et-permissions.md).

![Le panneau d'une tâche, avec cinq repères numérotés](./captures/detail-d-une-tache-light.webp)
![Le panneau d'une tâche, avec cinq repères numérotés](./captures/detail-d-une-tache-dark.webp)

1. **Le titre** : cliquez dessus pour le modifier.
2. **Le statut** : **À faire**, **En cours** ou **Terminé**. En dessous, depuis combien de temps la tâche a ce
   statut (par exemple « En cours depuis 7 jours »).
3. **Les réglages** : **Échéance**, **Assignés**, **Espace**, **Tags**, et **Créée par** (cliquez sur le nom pour
   ouvrir son profil).
4. **Les fichiers** de la tâche, avec **Ajouter** et **Lier**.
5. **Plus d'actions** : archiver ou supprimer la tâche.

Plus bas dans le panneau viennent les **Sous-tâches**.

## Modifier une tâche

Cliquez sur le champ à modifier : le titre, la description, l'échéance, les assignés, le space ou les tags. Chaque
modification est enregistrée automatiquement, moins d'une seconde après la dernière frappe ; le panneau affiche
**Enregistrement…** puis **Enregistré**. Fermer le panneau n'efface pas une modification en attente : elle est
enregistrée avant la fermeture.

- **Titre** : un titre vide n'est pas accepté ; le panneau remet le dernier titre enregistré.
- **Description** : en Markdown, avec mentions (**@**) et références cliquables vers un salon, un fichier ou une
  autre tâche. Échap annule la modification en cours.
- **Échéance** : une date et une heure ; la croix **Retirer l'échéance** l'enlève.
- **Assignés** : cherchez une personne et cochez-la. Dans un space, seuls ses membres peuvent être assignés. Chaque
  nouvel assigné reçoit la notification **Tâche assignée**.
- **Tags** : **Ajouter un tag** ouvre la liste des tags de l'organisation (voir
  [Tags, filtres et recherche](./tags-filtres-et-recherche.md)).

Terminer une tâche, par le statut ou en glissant sa carte dans **Terminé**, lance une petite animation de confettis.

## Joindre ou lier des fichiers

La section **Fichiers** réunit deux sortes de fichiers :

- **les pièces jointes**, envoyées dans la tâche avec **Ajouter**, par glisser-déposer ou en collant (Ctrl+V) dans
  la description. Elles sont chiffrées de bout en bout avec la clé du space, et rangées dans les fichiers du space,
  dans le dossier **Tâches**, sous un sous-dossier au titre de la tâche ;
- **les fichiers liés**, choisis avec **Lier** parmi les fichiers du space. Ils restent à leur place et portent
  l'étiquette **Lié**.

Cliquez sur un fichier pour l'ouvrir en grand : images, vidéos, sons, PDF et textes s'affichent dans la
visionneuse. Les images de moins de 15 Mo ont une miniature.

Pour retirer un fichier, survolez-le puis cliquez sur la croix :

- sur un fichier lié, **Retirer le lien (le fichier reste dans l'espace)** ;
- sur une pièce jointe, **Supprimer le fichier** : le fichier est supprimé.

> **Attention :** le bouton **Supprimer** de la visionneuse supprime le fichier lui-même, pas seulement son lien
> avec la tâche. Pour un fichier lié, il disparaît donc des fichiers du space.

Une tâche **Général** (perso) ne peut pas recevoir de fichiers : rattachez-la d'abord à un space.

## Gérer les sous-tâches

La section **Sous-tâches** liste les sous-tâches avec une barre d'avancement (par exemple **1/3**).

- Cochez le rond devant une sous-tâche pour la terminer, cochez-le à nouveau pour la rouvrir.
- Cliquez sur son titre pour ouvrir son propre panneau. Le panneau d'une sous-tâche propose un lien vers sa tâche
  parente.
- Tapez un titre dans **Ajouter une sous-tâche**, puis Entrée, pour en créer une.
- La croix **Supprimer la sous-tâche** la supprime, sans confirmation.

Supprimer une tâche supprime aussi ses sous-tâches.

## Déplacer une tâche vers un autre space

Le champ **Espace** déplace la tâche vers **Général** (tâche perso) ou vers un space dont vous êtes membre. Synco
affiche ensuite « Tâche déplacée vers « Chantiers » ».

Si des assignés ne sont pas membres du space visé, le panneau les nomme et prévient qu'ils seront retirés de la
tâche : **Déplacer quand même** confirme, **Annuler** renonce.

Le déplacement est refusé dans trois cas :

- **la tâche a des pièces jointes** : elles sont chiffrées avec la clé du space d'origine et ne seraient plus
  lisibles ailleurs. Retirez-les avant de déplacer la tâche ;
- **c'est une sous-tâche** : elle suit sa tâche parente, déplacez la tâche parente ;
- **vous n'avez pas la permission Créer des tâches** dans le space visé.

## Le panneau de tâche

- **Réduire** replie le panneau en une barre au bas de l'écran ; cliquez sur la barre pour le déplier. Vous pouvez
  aussi glisser le panneau vers le bas pour le réduire, et glisser une barre vers la droite pour la fermer.
- Ouvrir une autre tâche remplace le panneau déplié ; les panneaux réduits restent. Ctrl+clic (Cmd+clic sur macOS)
  ouvre la tâche à côté, autant que la largeur de l'écran le permet.
- Le dock garde au plus 8 panneaux, conversations Synco AI comprises ; au-delà, le plus ancien se ferme.
- **Échap** réduit le panneau actif.
- Dès deux panneaux ouverts, la pastille **Tout fermer** (ou **Maj+Échap**) les ferme tous. Si un brouillon de
  tâche est commencé, elle demande une confirmation sur place : **Brouillon perdu — confirmer**.

Sur un petit écran, le panneau s'ouvre en plein écran et ne se réduit pas.

## Archiver ou supprimer depuis le panneau

Le bouton **Plus d'actions** (les trois points) propose **Archiver la tâche** et **Supprimer la tâche**, ou
**Restaurer la tâche** pour une tâche archivée. Voir [Archiver et supprimer](./archives.md).

## Voir aussi

- [Créer une tâche](./creer-une-tache.md)
- [Les tableaux de tâches](./tableaux-des-taches.md)
- [Droits sur les tâches](./droits-et-permissions.md)
