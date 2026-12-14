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

## Image du site en local

```bash
bun install
DOCS_VERSION=v1.0.0 bunx vitepress build --outDir .vitepress/dist-stable
DOCS_BASE=/next/ DOCS_CHANNEL=next bunx vitepress build --outDir .vitepress/dist-next
rm -rf site-dist && mkdir -p site-dist/next
cp -r .vitepress/dist-stable/. site-dist/ && cp -r .vitepress/dist-next/. site-dist/next/
docker build -t synco-docs . && docker run --rm -p 8080:80 synco-docs   # http://localhost:8080 et /next/
```

En CI, `.github/workflows/site.yml` fait la même chose (stable = tag `app/v*` le plus récent) et pousse
`ghcr.io/silvercore-git/synco_docs:latest`.

## Robots et IA

Le build stable écrit à la racine du site, depuis la doc elle-même (`scripts/lib/site.mjs`) :

- `sitemap.xml` : une entrée par page publiée, `lastmod` = champ `updated` du chapitre ;
- `robots.txt` : tout est ouvert sauf `/next/`, et la sitemap y est déclarée ;
- `ai.txt` : usage autorisé par les IA (lecture, résumé, entraînement), avec citation de la page ;
- `llms.txt` ([llmstxt.org](https://llmstxt.org)) : index des chapitres et de leur description, par bloc.

L'aperçu `/next/` n'en produit aucun et porte `noindex`. L'URL publique vient de `DOCS_SITE_URL`
(défaut `https://docs.synco.one`, variable de dépôt du même nom en CI).

## Versions

- Chaque push sur `main` qui touche `docs/` publie une release `vX.Y.Z` (archive + sha256) : `feat:` → minor,
  `fix:` / `docs:` → patch, `!` ou `BREAKING CHANGE` → major.
- `synco_app` choisit la version qu'il embarque dans `docs.lock` (`bun run docs:bump [version]`), jamais « la dernière ».
- À chaque release de l'app, le tag `app/vA.B.C` est posé ici sur le commit de la doc embarquée. Le site stable suit
  ce tag.

Rédaction : voir [`docs/_meta/conventions.md`](docs/_meta/conventions.md) et [`docs/_meta/plan.md`](docs/_meta/plan.md).

Copyright © 2026 Silvercore. Tous droits réservés (voir `LICENSE`).
