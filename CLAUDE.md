# synco_docs — consignes pour les agents

Documentation produit de Synco. Lire d'abord `docs/_meta/conventions.md` (règles de rédaction et frontmatter)
et `docs/_meta/plan.md` (arborescence, état d'avancement, sources à lire par domaine).

## Règles

- On écrit la doc **ici**, jamais dans `synco_app/doc/` (ce dossier y est généré au build).
- **Ne rien affirmer que le code ne fait pas** : chaque phrase est vérifiée dans le code des dépôts Synco au moment
  de l'écriture (libellés d'interface exacts, droits, limites et valeurs par défaut).
- Un commit par chapitre ou modification distincte, conventional commits en français. Le type compte pour la
  version : `feat:` → minor, `fix:` / `docs:` → patch, `!` → major.
- `git add` avec des chemins explicites. Hook anti-secrets : `bun run setup` une fois.
- `bun run check` doit passer avant chaque commit de doc.
- Pas de nouvelle dépendance publiée depuis moins de 7 jours. Les scripts restent en Node pur, sans dépendance.
- Formats lus par du code (`manifest.json`, archive) : rétrocompatibles. `synco_app` lit l'ancien format et le nouveau.

## Commandes

| Commande | Rôle |
|---|---|
| `bun run check` | Vérifie frontmatter, `# Titre` = `title`, liens relatifs, unicité des ids, absence de HTML brut |
| `bun run pack` | `dist/synco-docs.tar.gz` (+ `.sha256`), tout `docs/` sauf `_meta/`, avec `manifest.json` |
| `bun run test` | Tests des scripts (`node --test`) |
| `bun run schemas [id…]` | Schémas dessinés du site (`captures/schemas/`), clair et sombre |
| `SYNCO_APP_DIR=… bun run captures [module/scène]` | Captures annotées du site (vraies vues de `synco_app`, données fictives), voir `docs/_meta/conventions.md` |
| `bun run docs:dev` / `docs:build` / `docs:preview` | Site VitePress ; `DOCS_BASE` fixe la base (`/` ou `/next/`) |

## Versionnage

- Tags `vX.Y.Z` posés par `.github/workflows/release.yml` (push `main` sur `docs/**`), calcul dans
  `scripts/release-version.mjs` + `scripts/lib/releaseVersion.mjs`.
- `stable.json` commité par `.github/workflows/site.yml` à la réception de `repository_dispatch: app-released`
  envoyé par la CI de `synco_app` ; le site stable (`/`) est construit depuis la version de doc qu'il indique.

## Mettre la doc à jour d'après le code

Le prompt `docs/_meta/synchroniser.md` répercute dans la doc les changements des dépôts Synco depuis la dernière
synchronisation (état dans `docs/_meta/sync.json`). Le lancer dans une session dédiée.
