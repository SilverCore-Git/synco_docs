#!/usr/bin/env node
// Version de la doc pour la CI de release (release.yml). La source de vérité est le dernier tag vX.Y.Z.
//
//   node scripts/release-version.mjs next [--bump auto|patch|minor|major]
//       Version suivante d'après les commits depuis le dernier tag v* (cf. lib/releaseVersion.mjs).
//       Aucun tag : v1.0.0. HEAD déjà tagué (relance sur le même commit) : cette version telle quelle.
//       Écrit version, tag, bump, existing dans $GITHUB_OUTPUT quand il existe.
import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUMPS, INITIAL_VERSION, bumpFromCommits, bumpVersion, parseVersion } from './lib/releaseVersion.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TAG_GLOB = 'v[0-9]*.[0-9]*.[0-9]*';

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
const tryGit = (...args) => {
  try { return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; }
};

function option(name) {
  const i = process.argv.indexOf(name);
  return i === -1 ? undefined : process.argv[i + 1];
}

function isVersionTag(tag) {
  try { parseVersion(tag); return tag.startsWith('v'); } catch { return false; }
}

function compare(a, b) {
  const [x, y] = [parseVersion(a), parseVersion(b)];
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
}

function commitsIn(range) {
  return git('log', '--format=%s%x1f%b%x1e', range)
    .split('\x1e')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => { const [subject, body = ''] = entry.split('\x1f'); return { subject, body }; });
}

function next() {
  const requested = option('--bump') || 'auto';
  if (requested !== 'auto' && !BUMPS.includes(requested)) throw new Error(`--bump invalide : ${requested}`);

  const onHead = tryGit('tag', '--points-at', 'HEAD', '--list', TAG_GLOB).split('\n').filter(isVersionTag);
  if (onHead.length) {
    const tag = onHead.sort((a, b) => compare(b, a))[0];
    return { version: tag.slice(1), tag, bump: 'none', existing: true };
  }

  const lastTag = tryGit('describe', '--tags', '--abbrev=0', '--match', TAG_GLOB, 'HEAD');
  if (!lastTag) {
    console.error(`Aucun tag v* : version initiale ${INITIAL_VERSION}`);
    return { version: INITIAL_VERSION, tag: `v${INITIAL_VERSION}`, bump: 'initial', existing: false };
  }
  const bump = requested === 'auto' ? bumpFromCommits(commitsIn(`${lastTag}..HEAD`)) : requested;
  const version = bumpVersion(lastTag, bump);
  console.error(`Base ${lastTag} · commits ${lastTag}..HEAD · bump ${bump} → ${version}`);
  return { version, tag: `v${version}`, bump, existing: false };
}

const [command] = process.argv.slice(2);
try {
  if (command === 'next') {
    const out = next();
    console.log(out.version);
    if (process.env.GITHUB_OUTPUT) {
      appendFileSync(process.env.GITHUB_OUTPUT, Object.entries(out).map(([k, v]) => `${k}=${v}\n`).join(''));
    }
  } else {
    console.error('Usage : release-version.mjs next [--bump auto|patch|minor|major]');
    process.exit(2);
  }
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
