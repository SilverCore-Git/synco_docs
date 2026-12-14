// Analyse légère du Markdown des chapitres : titres et ancres (calculées comme VitePress), liens, HTML brut.

// Copie exacte du slugify de VitePress 1.6.4 (dist/node/chunk-*.js, repris de @mdit-vue/shared), utilisé par
// markdown-it-anchor pour l'attribut id des titres. Toute montée de VitePress doit revérifier cette fonction :
// le test « ancres identiques à VitePress » de site.test.mjs compare avec le HTML réellement généré.
const rControl = /[\u0000-\u001f]/g;
const rSpecial = /[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g;
const rCombining = /[\u0300-\u036F]/g;
export const slugify = (str) =>
  str
    .normalize('NFKD')
    .replace(rCombining, '')
    .replace(rControl, '')
    .replace(rSpecial, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase();

/**
 * Texte d'un titre tel que markdown-it-anchor le passe à slugify : concaténation des jetons `text` et
 * `code_inline`. Le balisage d'emphase disparaît, le texte des liens reste, les images et le HTML disparaissent.
 */
export function headingText(inline) {
  let s = inline;
  const codes = [];
  s = s.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (_, _t, code) => {
    codes.push(code.replace(/^ (.*) $/, '$1'));
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = s.replace(/!\[[^\]]*\]\([^)]*\)/g, ''); // images
  s = s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'); // liens
  s = s.replace(/<\/?[A-Za-z][^>]*>/g, ''); // HTML
  s = s.replace(/(\*\*|__)(.+?)\1/g, '$2').replace(/(\*|_)(.+?)\1/g, '$2'); // emphase
  s = s.replace(/\\([!-/:-@[-`{-~])/g, '$1'); // échappements
  s = s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
  return s.trim();
}

/**
 * Parcourt le corps d'un chapitre ligne à ligne, hors blocs de code (``` ou ~~~).
 * @returns {{ lines: { text: string, no: number, code: boolean }[] }}
 */
function scan(body, firstLine = 1) {
  const out = [];
  let fence = null;
  body.split('\n').forEach((text, i) => {
    const f = /^\s{0,3}(`{3,}|~{3,})/.exec(text);
    if (f) {
      if (!fence) { fence = f[1]; out.push({ text, no: firstLine + i, code: true }); return; }
      if (f[1][0] === fence[0] && f[1].length >= fence.length) { fence = null; out.push({ text, no: firstLine + i, code: true }); return; }
    }
    out.push({ text, no: firstLine + i, code: Boolean(fence) });
  });
  return out;
}

/** Titres ATX (`#` à `######`) avec leur ancre VitePress, doublons suffixés -1, -2… comme markdown-it-anchor. */
export function extractHeadings(body, firstLine = 1) {
  const seen = new Set();
  const headings = [];
  for (const { text, no, code } of scan(body, firstLine)) {
    if (code) continue;
    const m = /^\s{0,3}(#{1,6})[ \t]+(.*?)(?:[ \t]+#+)?[ \t]*$/.exec(text);
    if (!m) continue;
    let raw = m[2];
    let explicit = null;
    const attr = /\s*\{#([^}\s]+)\}\s*$/.exec(raw);
    if (attr) { explicit = attr[1]; raw = raw.slice(0, attr.index); }
    const label = headingText(raw);
    const base = explicit ?? slugify(label);
    let anchor = base;
    for (let n = 1; seen.has(anchor); n++) anchor = `${base}-${n}`;
    seen.add(anchor);
    headings.push({ level: m[1].length, text: label, anchor, line: no });
  }
  return headings;
}

/** Retire le code en ligne d'une ligne (son contenu n'est ni du HTML ni un lien). */
function withoutInlineCode(line) {
  return line.replace(/(`+)[\s\S]*?[^`]\1(?!`)|``/g, (m) => ' '.repeat(m.length));
}

/** Liens Markdown `[texte](cible)` et `![alt](cible)` hors code. */
export function extractLinks(body, firstLine = 1) {
  const links = [];
  for (const { text, no, code } of scan(body, firstLine)) {
    if (code) continue;
    const line = withoutInlineCode(text);
    for (const m of line.matchAll(/!?\[(?:[^\]\\]|\\.)*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) {
      links.push({ target: m[1], line: no });
    }
  }
  return links;
}

/** HTML brut hors code : balises, commentaires. Les autoliens <https://…> et <mailto:…> sont du Markdown. */
export function findRawHtml(body, firstLine = 1) {
  const hits = [];
  for (const { text, no, code } of scan(body, firstLine)) {
    if (code) continue;
    const line = withoutInlineCode(text);
    const m = /<!--|<\/?[A-Za-z][A-Za-z0-9-]*(?:\s[^<>]*)?\/?>/.exec(line);
    if (m && !/^<(?:https?:|mailto:|[^\s@<>]+@[^\s@<>]+>)/i.test(m[0])) hits.push({ line: no, html: m[0].slice(0, 40) });
  }
  return hits;
}

/** Section d'un chapitre : du titre ciblé jusqu'au titre suivant de niveau inférieur ou égal (exclu). */
export function extractSection(body, anchor) {
  const headings = extractHeadings(body);
  const i = headings.findIndex((h) => h.anchor === anchor);
  if (i === -1) return null;
  const lines = body.split('\n');
  const start = headings[i].line - 1;
  const next = headings.slice(i + 1).find((h) => h.level <= headings[i].level);
  return lines.slice(start, next ? next.line - 1 : lines.length).join('\n').trimEnd();
}
