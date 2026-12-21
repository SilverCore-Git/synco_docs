# Synchroniser la documentation Synco avec l'historique git des dépôts

Mission récurrente : mettre la documentation de `synco_docs` à jour d'après ce qui a changé dans les dépôts Synco
depuis la dernière synchronisation. Tu ne réécris pas la doc : tu répercutes les changements de comportement visibles
(libellés, écrans, droits, limites, nouvelles fonctions, fonctions retirées).

Lis d'abord, dans `synco_docs` (branche `main` à jour, ou la dernière branche de doc si `main` n'a pas encore la doc) :
`CLAUDE.md`, `docs/_meta/conventions.md` et `docs/_meta/plan.md` (tableau « Sources à recouper par domaine »).

## 1. Règles (obligatoires)

1. **Worktrees seulement** : jamais de changement de branche dans `~/Documents/GitHub/synco_*` (l'utilisateur y
   travaille). Lecture du code dans un worktree détaché ou avec `git show <commit>:<chemin>` ; écriture dans un
   worktree `~/.cache/synco-worktrees/synco_docs-sync-<AAAA-MM-JJ>` sur une branche `docs/sync-<AAAA-MM-JJ>` partant
   de `origin/main` de `synco_docs`.
2. **La référence est `origin/<branche par défaut>`** de chaque dépôt (`git fetch` d'abord), pas les branches de
   fonctionnalité : la doc décrit ce qui est livré.
3. **Ne rien affirmer que le code ne fait pas.** Chaque phrase ajoutée ou modifiée est vérifiée dans le code au commit
   de référence. Un changement non vérifiable n'entre pas dans la doc : il va dans le rapport.
4. **Un commit par chapitre modifié**, conventional commits en français (`docs(<domaine>): <chapitre> — <ce qui
   change>`), `git add` par chemin, ligne `Co-Authored-By` fournie par l'environnement. `updated:` du chapitre mis à la
   date du jour.
5. `bun run check` à 0 erreur avant chaque commit ; à la fin, `bun run docs:build` puis
   `node scripts/check-anchors.mjs`. Une ancre qui disparaît casse les `id#ancre` déjà donnés par Synco AI : garder les
   titres de section stables, sauf nécessité, et corriger tous les liens.
6. **Pas de push, pas de PR, pas de tag** sans demande explicite. Outils de l'hôte via `host-spawn` (flatpak).
7. Formats lus par du code : rétrocompatibles (lire l'ancien format, écrire le nouveau).

## 2. L'état de synchronisation

Fichier `docs/_meta/sync.json` de `synco_docs` (hors archive et hors site, comme tout `_meta/`) :

```json
{
  "version": 1,
  "repos": {
    "synco_app": { "ref": "origin/main", "commit": "<sha complet>", "syncedAt": "AAAA-MM-JJ" }
  }
}
```

- `commit` = dernier commit de la branche de référence **entièrement répercuté** dans la doc.
- **S'il n'existe pas** (premier lancement) : le créer avec la base ci-dessous, la seule connue ; le commiter seul
  (`chore(meta): état de synchronisation de la doc`), puis faire la synchronisation à partir de cette base.

| Dépôt | Base (commit sur lequel la doc a été vérifiée) | Domaines concernés |
|---|---|---|
| `synco_app` | `68708d259e` (origin/main, 2026-12-12) | tous |
| `synco_api` | `e58589310c` (origin/main, 2026-12-12) | tous (droits, limites, e-mails) |
| `synco_ai_runtime` | `a3071cbdb3` | Synco AI |
| `Synco_AI_Gateway` | `38516ad322` | Synco AI |
| `synco_extension` | `9c426c5d51` | Extension, chiffrement |
| `synco_wh` | `22b626f3c8` | Webhooks |
| `synco_cdn` | `a761a9f0d0` | Fichiers |
| `synco_keyguard` | `606c1f9dac` | Chiffrement (PIN de récupération) |

Cette base ne vaut que pour les chapitres **réécrits** (ceux qui ont un frontmatter). Les anciens chapitres sans
frontmatter ne sont pas synchronisés : ils attendent leur réécriture (voir `plan.md`).

## 3. Déroulé

1. **Collecter** : pour chaque dépôt, `git fetch`, puis `git log --no-merges --format='%h %cs %s' <commit>..<ref>`
   et `git diff --stat <commit>..<ref>`. Ignorer ce qui ne change rien pour un utilisateur : tests, CI, refactor sans
   effet visible, `audits/`, doc de dev. Dans le doute, lire le diff.
2. **Relier aux chapitres**, par deux moyens complémentaires :
   - le tableau « Sources à recouper par domaine » de `plan.md` (chemin modifié → domaine → chapitres) ;
   - les **libellés** : pour chaque chaîne d'interface ajoutée, retirée ou modifiée dans le diff (`git diff -U0 …`
     sur les `.vue`, et les messages d'erreur ou e-mails de l'API), chercher l'ancienne chaîne dans `docs/`
     (`grep -rn`). Un libellé cité en gras dans la doc et changé dans le code est une correction obligatoire.
3. **Classer** chaque changement visible :
   - **à répercuter** : chapitre réécrit concerné, comportement vérifiable ;
   - **nouvelle fonction sans chapitre** : proposer où l'ajouter (chapitre existant ou nouveau), et l'écrire si elle
     relève d'un domaine déjà réécrit ;
   - **hors doc réécrite** : touche un ancien chapitre ou un domaine pas encore rédigé → seulement dans le rapport ;
   - **incohérence** : l'interface dit une chose, le code en fait une autre → la doc décrit le comportement réel, et le
     rapport le signale.
4. **Mettre à jour** chapitre par chapitre (vérification dans le code, rédaction selon `conventions.md`, check,
   commit). Garder les mêmes conventions : libellés exacts en gras, droits et limites chiffrés, « ce que Synco ne fait
   pas ».
   **Captures** : si une vue montrée par une scène de `captures/harness/scenes/` a changé, relancer cette scène
   (`SYNCO_APP_DIR=<worktree de l'app au commit de référence> bun run captures <module/scène>`), regarder les deux
   images produites, et revoir la liste des repères sous l'image. Commiter les images avec leur chapitre.
5. **Avancer l'état** : dans `sync.json`, chaque dépôt passe au commit de référence lu à l'étape 1 — seulement si tous
   ses changements visibles sont répercutés ou consignés dans le rapport. Commit à part
   (`chore(meta): synchronisation jusqu'au <date>`).
6. **Mettre à jour `plan.md`** si un domaine, une source ou un chapitre a été ajouté.
7. **S'arrêter pour relecture** et rendre le rapport.

Si un dépôt a beaucoup changé (plus de ~150 commits ou une refonte), traiter un dépôt à la fois et s'arrêter après
chacun.

## 4. Rapport attendu

- **Par dépôt** : plage synchronisée (`ancien..nouveau`), nombre de commits lus, changements visibles retenus.
- **Par chapitre modifié** : ce qui a changé et le commit de code qui le justifie.
- **Non répercuté** : changements touchant d'anciens chapitres ou des domaines non rédigés, nouvelles fonctions sans
  place, éléments non vérifiables.
- **Incohérences** interface / code trouvées.
- **Branche et commits** de `synco_docs`, ce qui reste à pousser, et le bloc bash à coller pour pousser et ouvrir la PR
  si l'utilisateur le souhaite. Une fois la PR fusionnée, la CI publie une release `vX.Y.Z` ; rappeler que l'app ne
  l'embarque qu'après `bun run docs:bump` dans `synco_app`.
