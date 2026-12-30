# Conventions de rédaction

La même source Markdown sert à deux lecteurs : **Synco AI** (outils `list_documentation`, `read_documentation`,
`search_documentation`, qui lisent l'archive embarquée dans `synco_app`) et le **site VitePress**. Ces règles servent
les deux. `bun run check` en vérifie la partie mécanique.

## Fichiers

- Un fichier = un sujet qu'on peut chercher seul (« comment inviter quelqu'un »), entre 60 et 250 lignes.
  Au-delà, on découpe.
- Noms en minuscules, sans accents, mots séparés par des tirets : `compte-et-connexion.md`.
- Les dossiers de premier niveau gardent leur préfixe numérique (`01-`, `02-`…) ; dans un dossier, l'ordre
  d'affichage vient du champ `order`, pas du nom.
- Chaque dossier a un `index.md` qui présente le domaine et liste ses chapitres avec une phrase chacun.
- L'identifiant d'un chapitre est son chemin sans extension à partir de `docs/` (`01-prise-en-main/organisations`).
  C'est ce que l'IA passe à `read_documentation`, éventuellement suivi d'une ancre
  (`01-prise-en-main/organisations#quitter-une-organisation`). Renommer un fichier change son identifiant : à éviter
  une fois publié.
- `_meta/` (ce dossier) n'est ni dans l'archive ni sur le site.

## En-tête (frontmatter) obligatoire

```yaml
---
title: Rejoindre une organisation
description: Accepter un lien d'invitation, choisir son organisation et passer de l'une à l'autre.
order: 4
group: Démarrer
audience: [membre]            # membre | admin-org | admin-instance | developpeur
module: socle                 # socle | ai | files | todo | agenda | whiteboard | webhooks | extension | admin | securite
keywords: [invitation, lien, code, rejoindre, changer d'organisation, Spacebar]
updated: 2026-12-01
---
```

| Champ | Type | Rôle |
|---|---|---|
| `title` | texte | Titre du chapitre, repris à l'identique par le `# Titre` de la page |
| `description` | texte | Une ou deux phrases factuelles. L'IA la lit dans l'index pour choisir le chapitre ; le site la met en `meta description` |
| `order` | entier ≥ 0 | Ordre dans le dossier. `index.md` prend `0` |
| `group` | texte | Sous-groupe du menu (« Démarrer », « Se repérer »…). Porté par ce champ, **pas par des sous-dossiers**, pour garder des identifiants courts |
| `audience` | liste | Parmi `membre`, `admin-org`, `admin-instance`, `developpeur` |
| `module` | texte | Parmi `socle`, `ai`, `files`, `todo`, `agenda`, `whiteboard`, `webhooks`, `extension`, `admin`, `securite` |
| `keywords` | liste | Mots de l'utilisateur absents du texte : synonymes, anciens noms, termes anglais. Ils pèsent dans la recherche de l'IA |
| `updated` | date `AAAA-MM-JJ` | Dernière vérification du chapitre contre le code |

Les blocs du site (Socle, Modules, Intégrations, Administration, Sécurité) se déduisent du dossier de premier niveau.

Les chapitres repris de l'ancienne doc et pas encore réécrits n'ont pas de frontmatter : `bun run check` les signale
par un avertissement, sans échec, jusqu'à leur remplacement.

## Structure d'une page

1. `# Titre`, identique à `title`.
2. Une introduction de 2 à 4 lignes : à quoi sert la fonction, qui y a accès.
3. Des sections `##` formulées comme la question ou la tâche de l'utilisateur
   (« Inviter un membre », « Que se passe-t-il si j'oublie mon PIN ? »).
4. Chaque section commence par la réponse, puis les étapes numérotées, puis les cas particuliers.
5. En fin de page, `## Voir aussi` avec des liens relatifs.

## Pour que l'IA trouve et cite juste

- Chaque section `##` se lit seule : pas de « comme vu plus haut », on répète le nom de la fonction. L'IA peut ne
  lire qu'une section (`id#ancre`).
- Libellés d'interface exacts, en gras, avec le chemin complet séparé par `›` : **Paramètres de l'organisation › IA**.
- Droits requis explicites : « Réservé aux membres ayant la permission **Gérer l'IA** ».
- Limites, quotas et délais écrits en clair, avec leur valeur par défaut.
- Dire aussi ce que Synco ne fait **pas** : c'est souvent la question posée à l'assistant.
- Les organisations comptent des milliers de membres : ne pas écrire comme pour une petite équipe.
- Pas d'émoji dans les titres (ancres stables, recherche propre).
- Avertissements en `> **Attention :** …`, rendu partout sans plugin.
- Pas de HTML brut (ni balises, ni commentaires) : il n'est pas rendu pareil dans l'app et sur le site.

## Captures d'écran (site seulement)

Une capture aide là où le texte peine à situer un élément : un tableau, un panneau, un menu. Une ou deux par
chapitre au plus, jamais pour un simple bouton.

- **Site seulement.** Les images ne sont pas dans l'archive embarquée par `synco_app` et Synco AI ne les voit pas :
  la page doit rester complète sans elles.
- **Produites, jamais retouchées à la main.** Chaque capture est une scène de `captures/harness/scenes/<module>/` :
  la vraie vue de `synco_app` montée avec les données fictives d'« Ondine Énergie » (jamais de données réelles).
  `SYNCO_APP_DIR=<checkout de synco_app> bun run captures [module/scène]` écrit
  `docs/<dossier>/captures/<scène>-light.webp` et `-dark.webp`. L'app doit être au commit que décrit la doc.
- **Deux thèmes.** Les deux fichiers s'écrivent l'un sous l'autre ; le site n'affiche que celui de son thème :

  ```md
  ![Le tableau Mes Tâches, avec cinq repères numérotés](./captures/mes-taches-light.webp)
  ![Le tableau Mes Tâches, avec cinq repères numérotés](./captures/mes-taches-dark.webp)
  ```

- **Repères numérotés.** Les ronds rouges de la scène (`annotations`) renvoient à une liste numérotée juste sous
  l'image, dans le même ordre. Chaque ligne se lit sans l'image : libellé exact en gras, puis ce qu'il fait.
- **À refaire quand l'écran change.** La synchronisation (`synchroniser.md`) relance les scènes des vues touchées
  et revoit leurs légendes.
- Texte alternatif : ce que montre l'écran, en une phrase.

## Schémas (site seulement)

Un schéma aide à comprendre un mécanisme qu'aucun écran ne montre. Les règles des captures s'appliquent (deux thèmes,
site seulement), avec ces différences :

- **Dessinés par du code** : `captures/schemas/*.mjs`, produits par `bun run schemas [id…]`. Le nom commence par `schema-`.
- **Le vert est réservé** aux clés et à ce qu'elles rendent lisible.
- **Un objet, un dessin** : les éléments communs (serveur, cadenas, formes de clé) sont dans `captures/schemas/dessin.mjs`.
- **Texte de 20 px au moins** dans le dessin (640 de large), pour rester lisible sur téléphone.
- **La page dit tout ce que dit le schéma.** Le texte alternatif le résume.

## Liens et ancres

- Liens relatifs, avec l'extension : `[Organisations](../01-prise-en-main/organisations.md)`. `bun run check` vérifie
  que la cible existe.
- Les ancres sont celles que génère VitePress à partir du titre de section ; le manifest les calcule de la même façon,
  pour que `id#ancre` marche dans l'app et sur le site. Éviter de lier une ancre dont le titre change souvent.

## Ton

- Français, vouvoiement, phrases courtes. On décrit l'interface, pas l'implémentation.
- Le détail technique (algorithmes, formats) va dans `securite/` ou dans les pages `audience: [developpeur]`.
- **Ne rien affirmer que le code ne fait pas** : chaque phrase est vérifiée dans le code au moment de l'écriture,
  et `updated` est mis à jour.

## Commits et versions

- Un commit par chapitre, en conventional commits français : `docs(socle): chapitre organisations`.
- Le type fixe la montée de version de la release : `feat:` → minor, `fix:` / `docs:` → patch, `!` → major.
