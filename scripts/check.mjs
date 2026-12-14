#!/usr/bin/env node
// bun run check : frontmatter complet et typé, « # Titre » = title, liens relatifs (et ancres), unicité des ids,
// absence de HTML brut. Code de sortie 1 en cas d'erreur ; les avertissements ne bloquent pas.
//   --strict    les avertissements deviennent bloquants
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkDocs, loadDocs } from './lib/docs.mjs';

const DOCS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../docs');
const chapters = loadDocs(DOCS);
const { errors, warnings } = checkDocs(DOCS, chapters);

const legacy = chapters.filter((c) => c.legacy).length;
for (const w of warnings) console.warn(`avertissement  ${w}`);
for (const e of errors) console.error(`erreur         ${e}`);
console.log(
  `check : ${chapters.length} chapitres (${legacy} anciens sans frontmatter), ` +
    `${errors.length} erreur(s), ${warnings.length} avertissement(s)`,
);
if (errors.length || (process.argv.includes('--strict') && warnings.length)) process.exit(1);
