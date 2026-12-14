#!/usr/bin/env node
// bun run pack : archive de la doc embarquée par synco_app.
//   dist/synco-docs.tar.gz         tout docs/ sauf _meta/ et fichiers cachés, plus manifest.json à la racine
//   dist/synco-docs.tar.gz.sha256  « <sha256>  synco-docs.tar.gz »
//
//   --version vX.Y.Z   version écrite dans le manifest (défaut : $DOCS_VERSION, sinon « local »)
//
// La date (manifest.generatedAt et dates des entrées tar) est celle du commit HEAD : une même révision donne
// une archive identique. Hors git, on prend $SOURCE_DATE_EPOCH, sinon l'instant présent.
//
// Format de manifest.json (lu par synco_app/src/services/DocumentationService.ts ; tout changement reste
// rétrocompatible, voir CLAUDE.md) :
//   { version, generatedAt, chapters: [{ id, title, description, group, order, module, audience, keywords,
//     headings: [{ level, text, anchor }] }] }
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkDocs, listPublished, loadDocs, manifestEntry } from './lib/docs.mjs';
import { createTarGz } from './lib/tar.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'docs');
const DIST = path.join(ROOT, 'dist');
const NAME = 'synco-docs.tar.gz';

function option(name) {
  const i = process.argv.indexOf(name);
  return i === -1 ? undefined : process.argv[i + 1];
}

function sourceDate() {
  try {
    const s = execFileSync('git', ['log', '-1', '--format=%ct'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (/^\d+$/.test(s)) return Number(s);
  } catch { /* hors git */ }
  if (/^\d+$/.test(process.env.SOURCE_DATE_EPOCH ?? '')) return Number(process.env.SOURCE_DATE_EPOCH);
  return Math.floor(Date.now() / 1000);
}

const version = option('--version') || process.env.DOCS_VERSION || 'local';
const chapters = loadDocs(DOCS);
const { errors } = checkDocs(DOCS, chapters);
if (errors.length) {
  for (const e of errors) console.error(`erreur  ${e}`);
  console.error(`pack : ${errors.length} erreur(s), lancer bun run check`);
  process.exit(1);
}

const epoch = sourceDate();
const manifest = {
  version,
  generatedAt: new Date(epoch * 1000).toISOString(),
  chapters: chapters.map(manifestEntry),
};

const files = listPublished(DOCS);
if (files.includes('manifest.json')) throw new Error('docs/manifest.json est réservé au manifest généré');
const entries = [
  ...files.map((rel) => ({ path: rel, data: readFileSync(path.join(DOCS, rel)) })),
  { path: 'manifest.json', data: `${JSON.stringify(manifest, null, 2)}\n` },
];

const archive = createTarGz(entries, epoch);
const sha256 = createHash('sha256').update(archive).digest('hex');
mkdirSync(DIST, { recursive: true });
writeFileSync(path.join(DIST, NAME), archive);
writeFileSync(path.join(DIST, `${NAME}.sha256`), `${sha256}  ${NAME}\n`);
console.log(`pack : ${NAME} (${entries.length} fichiers, ${chapters.length} chapitres, ${archive.length} octets, version ${version})`);
console.log(`sha256 ${sha256}`);
