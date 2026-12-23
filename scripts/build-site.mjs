#!/usr/bin/env node
// Assemble site-dist/, le dossier que le Dockerfile copie dans l'image nginx. Lancé par site.yml, check.yml et
// tout autre CI qui construit l'image :
//   /        stable : la doc du tag app/v* le plus récent (celle embarquée par la dernière app publiée) ;
//                     sans tag app/*, la dernière release vX.Y.Z ; sans aucun tag, HEAD
//   /next/   aperçu : HEAD
//
//   node scripts/build-site.mjs && docker build .
//
// Il faut bun, et l'historique avec les tags (git fetch --tags --unshallow sur un clone partiel) : un clone sans
// tags construit HEAD comme stable. DOCS_SITE_URL est transmise aux builds (voir .vitepress/config.mts).
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NEXT = path.join(ROOT, '.vitepress/dist-next');
const STABLE = path.join(ROOT, '.vitepress/dist-stable');
const SITE = path.join(ROOT, 'site-dist');
const DOCS_TAG = 'v[0-9]*.[0-9]*.[0-9]*';

const run = (cwd, env, cmd, ...args) => execFileSync(cmd, args, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });
const latestTag = (...args) =>
  execFileSync('git', ['tag', '--sort=-v:refname', ...args], { cwd: ROOT, encoding: 'utf8' }).split('\n')[0];

function build(cwd, outDir, env) {
  run(cwd, {}, 'bun', 'install', '--frozen-lockfile');
  run(cwd, env, 'bun', 'x', 'vitepress', 'build', '--outDir', outDir);
}

const appTag = latestTag('--list', 'app/v*');
const latestDocs = latestTag('--list', DOCS_TAG);
const ref = appTag || latestDocs || 'HEAD';
const docsVersion = appTag ? latestTag('--points-at', `${appTag}^{commit}`, '--list', DOCS_TAG) : latestDocs;
const appVersion = appTag.replace('app/v', '');
console.log(`Stable : ${ref} (app ${appVersion || '—'}, doc ${docsVersion || '—'}) ; dernière release de doc : ${latestDocs || '—'}`);

run(ROOT, {}, 'node', 'scripts/check.mjs');
build(ROOT, NEXT, { DOCS_BASE: '/next/', DOCS_CHANNEL: 'next', DOCS_VERSION: latestDocs, DOCS_APP_VERSION: '' });
run(ROOT, {}, 'node', 'scripts/check-anchors.mjs', NEXT);

const tmp = mkdtempSync(path.join(tmpdir(), 'synco-docs-'));
const worktree = path.join(tmp, 'stable');
try {
  run(ROOT, {}, 'git', 'worktree', 'add', '--detach', worktree, ref);
  build(worktree, STABLE, { DOCS_BASE: '/', DOCS_CHANNEL: 'stable', DOCS_VERSION: docsVersion, DOCS_APP_VERSION: appVersion });
} finally {
  rmSync(tmp, { recursive: true, force: true });
  run(ROOT, {}, 'git', 'worktree', 'prune');
}

rmSync(SITE, { recursive: true, force: true });
cpSync(STABLE, SITE, { recursive: true });
cpSync(NEXT, path.join(SITE, 'next'), { recursive: true });
console.log('site-dist/ prêt : docker build .');
