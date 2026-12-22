---
title: Spaces et catégories
description: Créer un space, choisir ses membres, régler son nom, son icône et ses permissions, le quitter ou le supprimer, organiser ses threads en catégories et rechercher dans un space.
order: 1
group: Organiser
audience: [membre, admin-org]
module: socle
keywords: [space, espace, espace de travail, workspace, créer un espace, membres d'un espace, quitter un espace, supprimer un espace, catégorie, créer une catégorie, réordonner, glisser, permissions du space, recherche, rechercher dans un espace, Ctrl+F]
updated: 2026-12-22
---

# Spaces et catégories

Un space (ou espace) regroupe les threads, les fichiers et les tâches d'une équipe, d'un service ou d'un projet. Seuls
ses membres le voient. Dans un space, les threads sont rangés en catégories. Ce chapitre explique comment créer et
régler un space et organiser ses catégories.

## Créer un space

Réservé aux membres dont un rôle a la permission **Créer des spaces**.

1. En bas de la Spacebar, cliquez sur **Créer un nouvel espace**.
2. **Créer un nouvel espace de travail** : saisissez le **Nom de l'espace**, puis **Continuer**.
3. Choisissez l'icône du space, puis **Continuer**.
4. Ajoutez les membres : cliquez sur **AJOUTER** à côté des membres **Disponibles** ; ils passent dans **Membres
   séléctionnés**. **RETIRER** les enlève.
5. Cliquez sur **Créer l'espace**.

Vous devenez le créateur du space. Il démarre avec deux catégories : **Salons textuels** et **Salons vocaux**.

## Régler un space

Ouvrez le space, puis le menu de la barre latérale (à droite du nom du space) et choisissez **Paramètres**. La
fenêtre a quatre onglets.

| Onglet | Contenu |
|---|---|
| **Général** | Le **Nom du Space**, son icône (**Modifier l'icône du Space**) et son identifiant, à copier. |
| **Membres** | **Gestion des membres** : ajouter ou retirer des membres du space. |
| **Permissions** | Ce que chaque rôle peut faire dans ce space. |
| **Webhooks** | Les webhooks qui publient dans les threads du space (voir la partie Intégrations). |

Les modifications s'enregistrent avec la barre **Modifications non enregistrées** qui apparaît en bas de la fenêtre.

### Qui peut modifier quoi ?

- **Nom et icône** : le propriétaire de l'organisation ou un rôle ayant **Gérer le space**.
- **Membres du space** : seulement le membre qui a créé le space. Il ne peut pas en être retiré.
- **Permissions** : un rôle ayant **Régler les permissions**, pour les rôles inférieurs au sien.

## Régler les permissions d'un space

L'onglet **Permissions** affiche les rôles de l'organisation et, pour chacun, ses permissions dans ce space. Chaque
permission prend une valeur :

- **Hériter** : reprend la valeur définie sur le rôle dans les paramètres de l'organisation ;
- **Autoriser** ;
- **Refuser**.

La **Valeur du rôle** est rappelée sous chaque permission laissée sur **Hériter**. **Tout hériter** remet toutes les
permissions d'un rôle sur **Hériter** ; le bouton n'apparaît que si le rôle a des permissions redéfinies dans ce
space. Leur nombre s'affiche à côté du rôle, dans la liste. Le champ **Rechercher une permission...** filtre la liste.

![L'onglet Permissions de la fenêtre de réglage d'un space, avec cinq repères numérotés](./captures/permissions-d-un-space-light.webp)
![L'onglet Permissions de la fenêtre de réglage d'un space, avec cinq repères numérotés](./captures/permissions-d-un-space-dark.webp)

1. Les onglets de la fenêtre : **Général**, **Membres**, **Permissions**, **Webhooks**.
2. Les rôles de l'organisation. Un cadenas marque un rôle égal ou supérieur au vôtre ; le nombre à droite d'un rôle
   compte ses permissions redéfinies dans ce space.
3. **Rechercher une permission...** filtre les permissions du rôle choisi.
4. **Tout hériter** remet toutes les permissions du rôle sur **Hériter**.
5. Une permission redéfinie : **Autoriser** est actif à la place d'**Hériter**.

Limites :

- un rôle égal ou supérieur au vôtre n'est pas modifiable ;
- le rôle propriétaire garde tous ses droits, ici comme ailleurs ;
- vous ne pouvez pas accorder une permission que vous ne détenez pas.

Les permissions disponibles et leur portée sont détaillées dans la partie Administration (rôles et permissions).

## Quitter un space

Dans le menu de la barre latérale du space, cliquez sur **Quitter**, cochez **Je comprends que je perdrai l'accès à cet
espace et à ses salons.** et confirmez avec **Quitter l'espace**. Vous n'aurez plus accès au space ni à ses salons ; un
membre devra vous y réinviter. Le créateur du space ne peut pas le quitter.

## Supprimer un space

Réservé au propriétaire de l'organisation et aux rôles ayant **Supprimer le space**. Dans le menu du space, cliquez sur
**Supprimer** et confirmez. L'option **Supprimer aussi les fichiers et dossiers liés dans le gestionnaire de
fichiers** efface aussi les fichiers du space.

> **Attention :** la suppression d'un space est définitive.

## Organiser les threads en catégories

Une catégorie regroupe des threads dans la barre latérale. Cliquez sur son nom pour la replier ou la déplier.

**Créer une catégorie** (permission **Gérer les catégories**) : menu de la barre latérale, **Créer une catégorie**,
saisissez le **Nom de la catégorie**, puis **Créer la catégorie**. Un clic droit dans la barre latérale propose aussi
**Créer une catégorie** et **Créer un salon**.

**Réordonner les threads** : faites glisser un thread dans sa catégorie ou vers une autre catégorie. Tout membre du
space peut le faire, et le nouvel ordre s'applique pour tout le monde.

## Rechercher dans un space

Le bouton **Rechercher** de la barre latérale, ou **Ctrl+F** (**Cmd+F** sur macOS), ouvre la recherche du space.
Tapez un mot-clé ou une idée (**Rechercher par sens ou mot-clé...**) : Synco retrouve les messages, threads, tâches et
fichiers du space, avec un pourcentage de correspondance. Cliquez sur un résultat pour l'ouvrir.

La recherche se fait sur votre appareil, y compris dans les messages chiffrés. À la première utilisation, Synco
télécharge son moteur de recherche (**Premier démarrage du moteur : … %**).

## Voir aussi

- [Threads](./salons.md)
- [Messages](./messages.md)
- [Se repérer dans l'interface](../01-prise-en-main/interface.md)
- [Notifications](../01-prise-en-main/notifications.md)
