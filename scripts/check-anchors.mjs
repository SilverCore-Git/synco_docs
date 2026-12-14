#!/usr/bin/env node
// Après `bun run docs:build` : vérifie que les ancres calculées pour le manifest (scripts/lib/markdown.mjs) sont
// exactement les attributs id des titres générés par VitePress. Sans cette égalité, un `id#ancre` lu par Synco AI
// ne correspondrait pas au lien du site. À relancer à chaque montée de VitePress.
//   node scripts/check-anchors.mjs [dossier du build, défaut .vitepress/dist]
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadDocs } from './lib/docs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.resolve(process.argv[2] || path.join(ROOT, '.vitepress/dist'));
if (!existsSync(DIST)) {
  console.error(`check-anchors : ${DIST} absent, lancer bun run docs:build`);
  process.exit(2);
}

let pages = 0;
const problems = [];
for (const ch of loadDocs(path.join(ROOT, 'docs'))) {
  const html = path.join(DIST, `${ch.id}.html`);
  if (!existsSync(html)) { problems.push(`${ch.id} : page absente du build`); continue; }
  pages++;
  const built = [...readFileSync(html, 'utf8').matchAll(/<h([1-6])[^>]*\bid="([^"]+)"/g)].map((m) => ({
    level: Number(m[1]),
    anchor: m[2].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"),
  }));
  const ours = ch.headings.map((h) => ({ level: h.level, anchor: h.anchor }));
  const a = JSON.stringify(ours);
  const b = JSON.stringify(built);
  if (a !== b) {
    const missing = ours.filter((h) => !built.some((x) => x.anchor === h.anchor)).map((h) => h.anchor);
    const extra = built.filter((h) => !ours.some((x) => x.anchor === h.anchor)).map((h) => h.anchor);
    problems.push(`${ch.id} : ancres différentes (manifest seul : ${missing.join(', ') || '—'} ; VitePress seul : ${extra.join(', ') || '—'})`);
  }
}
for (const p of problems) console.error(`erreur  ${p}`);
console.log(`check-anchors : ${pages} pages comparées, ${problems.length} écart(s)`);
process.exit(problems.length ? 1 : 0);
