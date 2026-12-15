// Chargement et vérification des chapitres de docs/ (partagé par check.mjs, pack.mjs et le site VitePress).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { splitFrontmatter } from './frontmatter.mjs';
import { extractHeadings, extractLinks, findRawHtml } from './markdown.mjs';

export const AUDIENCES = ['membre', 'admin-org', 'admin-instance', 'developpeur'];
export const MODULES = ['socle', 'ai', 'files', 'todo', 'agenda', 'whiteboard', 'webhooks', 'extension', 'admin', 'securite'];
export const FIELDS = ['title', 'description', 'order', 'group', 'audience', 'module', 'keywords', 'updated'];

/** Blocs de premier niveau du site, déduits du dossier de premier niveau. */
export const BLOCKS = [
  { key: 'socle', label: 'Socle', dirs: ['01-prise-en-main', '02-communication'] },
  { key: 'modules', label: 'Modules', dirs: ['03-synco-ai', '04-fichiers', '05-taches', '06-agenda', '07-tableau-blanc'] },
  { key: 'integrations', label: 'Intégrations', dirs: ['08-webhooks', '09-extension'] },
  { key: 'administration', label: 'Administration', dirs: ['10-administration'] },
  { key: 'securite', label: 'Sécurité', dirs: ['securite'] },
];

export function blockOf(id) {
  const top = id.includes('/') ? id.split('/')[0] : null;
  return BLOCKS.find((b) => b.dirs.includes(top))?.key ?? (top ? 'autres' : 'racine');
}

const isMeta = (rel) => rel === '_meta' || rel.startsWith('_meta/');
// docs/public/ : fichiers statiques du site (logo, favicon), copiés tels quels par VitePress ; pas dans l'archive.
const isSiteOnly = (rel) => rel === 'public' || rel.startsWith('public/');

/** Fichiers .md de docs/, relatifs, triés, hors _meta/. */
export function listMarkdown(docsDir) {
  const out = [];
  const walk = (rel) => {
    for (const name of readdirSync(path.join(docsDir, rel)).sort()) {
      const child = rel ? `${rel}/${name}` : name;
      if (name.startsWith('.') || isMeta(child) || isSiteOnly(child)) continue;
      const st = statSync(path.join(docsDir, child));
      if (st.isDirectory()) walk(child);
      else if (name.endsWith('.md')) out.push(child);
    }
  };
  walk('');
  return out;
}

/** Fichiers publiés (archive, site) : tout docs/ hors _meta/ et fichiers cachés. */
export function listPublished(docsDir) {
  const out = [];
  const walk = (rel) => {
    for (const name of readdirSync(path.join(docsDir, rel)).sort()) {
      const child = rel ? `${rel}/${name}` : name;
      if (name.startsWith('.') || isMeta(child) || isSiteOnly(child)) continue;
      if (statSync(path.join(docsDir, child)).isDirectory()) walk(child);
      else out.push(child);
    }
  };
  walk('');
  return out;
}

export const idOf = (rel) => rel.replace(/\.md$/, '');

/** Lit un chapitre. `legacy` : ancien chapitre sans frontmatter, toléré jusqu'à sa réécriture. */
export function loadChapter(docsDir, rel) {
  const text = readFileSync(path.join(docsDir, rel), 'utf8');
  const id = idOf(rel);
  let fm;
  let parseError = null;
  try {
    fm = splitFrontmatter(text);
  } catch (e) {
    parseError = e.message;
    fm = { data: {}, body: text.replace(/^---\r?\n[\s\S]*?\r?\n---[ \t]*\r?\n/, ''), bodyLine: 1 };
  }
  const legacy = fm.data === null;
  const data = fm.data ?? {};
  const headings = extractHeadings(fm.body, fm.bodyLine);
  const h1 = headings.find((h) => h.level === 1);
  return {
    id,
    file: rel,
    legacy,
    parseError,
    data,
    title: typeof data.title === 'string' ? data.title : h1?.text ?? id,
    description: typeof data.description === 'string' ? data.description : '',
    group: typeof data.group === 'string' ? data.group : '',
    order: Number.isInteger(data.order) ? data.order : null,
    module: typeof data.module === 'string' ? data.module : '',
    audience: Array.isArray(data.audience) ? data.audience : [],
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    updated: data.updated != null ? String(data.updated) : '',
    headings,
    body: fm.body,
    bodyLine: fm.bodyLine,
    lineCount: text.split('\n').length,
  };
}

export function loadDocs(docsDir) {
  return listMarkdown(docsDir).map((rel) => loadChapter(docsDir, rel));
}

function validDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(s);
}

function checkFrontmatter(ch, report) {
  const d = ch.data;
  const missing = FIELDS.filter((f) => !Object.hasOwn(d, f));
  if (missing.length) report(null, `frontmatter : champ(s) manquant(s) ${missing.join(', ')}`);
  const extra = Object.keys(d).filter((k) => !FIELDS.includes(k));
  if (extra.length) report(null, `frontmatter : champ(s) inconnu(s) ${extra.join(', ')}`, 'warning');
  if ('title' in d && (typeof d.title !== 'string' || !d.title.trim())) report(null, 'title : texte non vide attendu');
  if ('description' in d && (typeof d.description !== 'string' || !d.description.trim())) report(null, 'description : texte non vide attendu');
  if ('group' in d && (typeof d.group !== 'string' || !d.group.trim())) report(null, 'group : texte non vide attendu');
  if ('order' in d && !(Number.isInteger(d.order) && d.order >= 0)) report(null, 'order : entier ≥ 0 attendu');
  if ('module' in d && !MODULES.includes(d.module)) report(null, `module : « ${d.module} » inconnu (${MODULES.join(' | ')})`);
  if ('audience' in d) {
    if (!Array.isArray(d.audience) || d.audience.length === 0) report(null, 'audience : liste non vide attendue');
    else for (const a of d.audience) if (!AUDIENCES.includes(a)) report(null, `audience : « ${a} » inconnu (${AUDIENCES.join(' | ')})`);
  }
  if ('keywords' in d && (!Array.isArray(d.keywords) || d.keywords.some((k) => typeof k !== 'string' || !k.trim()))) {
    report(null, 'keywords : liste de textes attendue');
  }
  if ('updated' in d && !validDate(String(d.updated))) report(null, 'updated : date AAAA-MM-JJ attendue');
}

/**
 * Vérifie tous les chapitres. Les anciens chapitres sans frontmatter ne produisent que des avertissements.
 * @returns {{ errors: string[], warnings: string[] }}
 */
export function checkDocs(docsDir, chapters = loadDocs(docsDir)) {
  const errors = [];
  const warnings = [];
  const byFile = new Map(chapters.map((c) => [c.file, c]));

  // Unicité des ids, y compris sans tenir compte de la casse (systèmes de fichiers de macOS et Windows).
  const lower = new Map();
  for (const c of chapters) {
    const k = c.id.toLowerCase();
    if (lower.has(k)) errors.push(`${c.file} : identifiant « ${c.id} » en conflit avec ${lower.get(k)}`);
    else lower.set(k, c.file);
  }

  for (const ch of chapters) {
    const report = (line, msg, level = 'error') => {
      const where = line ? `${ch.file}:${line}` : ch.file;
      (level === 'error' && !ch.legacy ? errors : warnings).push(`${where} : ${msg}`);
    };

    if (ch.parseError) { report(null, `frontmatter illisible (${ch.parseError})`); continue; }
    if (ch.legacy) report(null, 'ancien chapitre sans frontmatter (à réécrire selon docs/_meta/conventions.md)', 'warning');
    else checkFrontmatter(ch, report);

    const h1s = ch.headings.filter((h) => h.level === 1);
    if (h1s.length === 0) report(null, 'aucun titre « # »');
    else {
      if (h1s.length > 1) report(h1s[1].line, 'plusieurs titres « # »');
      if (ch.headings[0].level !== 1) report(ch.headings[0].line, 'le premier titre doit être le « # Titre »');
      if (!ch.legacy && typeof ch.data.title === 'string' && h1s[0].text !== ch.data.title) {
        report(h1s[0].line, `« # ${h1s[0].text} » différent de title « ${ch.data.title} »`);
      }
    }
    if (!ch.legacy && path.basename(ch.file) !== 'index.md' && (ch.lineCount < 60 || ch.lineCount > 250)) {
      report(null, `${ch.lineCount} lignes (attendu entre 60 et 250)`, 'warning');
    }

    for (const h of findRawHtml(ch.body, ch.bodyLine)) report(h.line, `HTML brut interdit (${h.html})`);

    for (const { target, line } of extractLinks(ch.body, ch.bodyLine)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue; // https:, mailto:…
      if (target.startsWith('/')) { report(line, `lien absolu « ${target} » : utiliser un lien relatif`); continue; }
      const [rawPath, anchor] = target.split('#');
      let decoded;
      try { decoded = decodeURIComponent(rawPath); } catch { decoded = rawPath; }
      const destRel = rawPath === '' ? ch.file : path.posix.normalize(path.posix.join(path.posix.dirname(ch.file), decoded));
      if (destRel.startsWith('../')) { report(line, `lien « ${target} » hors de docs/`); continue; }
      if (isMeta(destRel)) { report(line, `lien « ${target} » vers _meta/, qui n'est pas publié`); continue; }
      if (!existsSync(path.join(docsDir, destRel))) { report(line, `lien cassé « ${target} »`); continue; }
      if (anchor && destRel.endsWith('.md')) {
        const dest = byFile.get(destRel);
        if (dest && !dest.headings.some((h) => h.anchor === anchor)) report(line, `ancre « #${anchor} » absente de ${destRel}`);
      }
    }
  }
  return { errors, warnings };
}

/** Entrée du manifest pour un chapitre (format lu par synco_app, voir pack.mjs). */
export function manifestEntry(ch) {
  return {
    id: ch.id,
    title: ch.title,
    description: ch.description,
    group: ch.group,
    order: ch.order ?? 0,
    module: ch.module || (ch.id.startsWith('securite/') ? 'securite' : ''),
    audience: ch.audience,
    keywords: ch.keywords,
    headings: ch.headings.map(({ level, text, anchor }) => ({ level, text, anchor })),
  };
}
