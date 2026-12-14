# Synco — documentation

Source unique de la documentation de Synco. Elle a deux consommateurs :

- **Synco AI**, dans l'app : `synco_app` embarque au build une version figée de cette doc (fichier `docs.lock`)
  et l'IA la lit avec ses outils `list_documentation`, `read_documentation` et `search_documentation` ;
- **le site** construit avec VitePress, servi par une image nginx (`ghcr.io/silvercore-git/synco_docs`) :
  `/` montre la doc de la dernière version publiée de l'app, `/next/` celle de `main`.

## Organisation

```
docs/            la documentation (Markdown + frontmatter YAML), un fichier par sujet
docs/_meta/      plan, conventions, docs de développement : ni dans l'archive, ni sur le site
scripts/         vérification (check), archive pour l'app (pack), versionnage, hook anti-secrets
.vitepress/      configuration et thème du site
```

L'identifiant d'un chapitre est son chemin sans extension, à partir de `docs/` : `01-prise-en-main/organisations`.

## Commandes

```bash
bun install          # dépendances du site (VitePress)
bun run setup        # active le hook pre-commit anti-secrets
bun run check        # frontmatter, titres, liens, unicité des ids, HTML brut
bun run pack         # dist/synco-docs.tar.gz + .sha256 (avec manifest.json)
bun run test         # tests des scripts
bun run docs:dev     # site en local
bun run docs:build   # site statique (DOCS_BASE=/next/ pour l'aperçu)
```

## Versions

- Chaque push sur `main` qui touche `docs/` publie une release `vX.Y.Z` (archive + sha256) : `feat:` → minor,
  `fix:` / `docs:` → patch, `!` ou `BREAKING CHANGE` → major.
- `synco_app` choisit la version qu'il embarque dans `docs.lock` (`bun run docs:bump [version]`), jamais « la dernière ».
- À chaque release de l'app, le tag `app/vA.B.C` est posé ici sur le commit de la doc embarquée. Le site stable suit
  ce tag.

Rédaction : voir [`docs/_meta/conventions.md`](docs/_meta/conventions.md) et [`docs/_meta/plan.md`](docs/_meta/plan.md).

Copyright © 2026 Silvercore. Tous droits réservés (voir `LICENSE`).
