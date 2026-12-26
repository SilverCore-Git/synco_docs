#!/usr/bin/env node
// Assemble site-dist/, le dossier que le Dockerfile copie dans l'image nginx. Lancé par site.yml, check.yml et
// tout autre CI qui construit l'image :
//   /        stable : la doc embarquée par la dernière app publiée (stable.json, écrit par site.yml) ;
//                     sans ce fichier, la dernière release vX.Y.Z ; sans aucun tag, HEAD
//   /next/   aperçu : HEAD
//
//   node scripts/build-site.mjs && docker build .
//
// Il faut bun, et l'historique avec les tags (git fetch --tags --unshallow sur un clone partiel) : un clone sans
// tags construit HEAD comme stable. DOCS_SITE_URL est transmise aux builds (voir .vitepress/config.mts).
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NEXT = path.join(ROOT, '.vitepress/dist-next');
const STABLE = path.join(ROOT, '.vitepress/dist-stable');
const SITE = path.join(ROOT, 'site-dist');
const STABLE_JSON = path.join(ROOT, 'stable.json');

const run = (cwd, env, cmd, ...args) => execFileSync(cmd, args, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });
const tags = execFileSync('git', ['tag', '--sort=-v:refname', '--list', 'v[0-9]*.[0-9]*.[0-9]*'], { cwd: ROOT, encoding: 'utf8' });

function build(cwd, outDir, env) {
  run(cwd, {}, 'bun', 'install', '--frozen-lockfile');
  run(cwd, env, 'bun', 'x', 'vitepress', 'build', '--outDir', outDir);
}

const latestDocs = tags.split('\n')[0];
// Sans tags (clone partiel de check.yml), la version de stable.json est introuvable : HEAD.
const released = latestDocs && existsSync(STABLE_JSON) ? JSON.parse(readFileSync(STABLE_JSON, 'utf8')) : {};
const appVersion = released.app || '';
const docsVersion = released.docs || latestDocs;
const ref = docsVersion ? `refs/tags/${docsVersion}` : 'HEAD';
console.log(`Stable : ${docsVersion || 'HEAD'} (app ${appVersion || '—'}) ; dernière release de doc : ${latestDocs || '—'}`);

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
