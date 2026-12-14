// Fichiers pour les robots du site public (sitemap.xml, robots.txt, ai.txt, llms.txt), dérivés de la doc à chaque
// build : ajouter, retirer ou dater (`updated`) un chapitre suffit à les mettre à jour.
import { BLOCKS, blockOf } from './docs.mjs';

export const DEFAULT_SITE_URL = 'https://docs.synco.one';

/** URL publique de la doc stable, sans slash final. Lève une erreur si elle n'est pas une URL http(s) absolue. */
export function siteUrlOf(raw) {
  const value = (raw || DEFAULT_SITE_URL).trim();
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`DOCS_SITE_URL invalide : ${value}`);
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error(`DOCS_SITE_URL invalide : ${value}`);
  return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
}

/** Chemin d'un chapitre sur le site, sans slash initial : `01-prise-en-main/salons`, `01-prise-en-main/`, `` (accueil). */
export const pathOf = (id) => id.replace(/(^|\/)index$/, '$1');

/** `updated` (AAAA-MM-JJ) par chemin de page, pour le `lastmod` du sitemap. */
export function lastmodByPath(chapters) {
  const map = new Map();
  for (const c of chapters) if (/^\d{4}-\d{2}-\d{2}$/.test(c.updated)) map.set(pathOf(c.id), c.updated);
  return map;
}

/** Ajoute `lastmod` aux entrées du sitemap de VitePress (url relative à la base, sans slash initial). */
export function withLastmod(items, chapters) {
  const dates = lastmodByPath(chapters);
  return items.map((item) => {
    const date = dates.get(item.url.replace(/^\//, ''));
    return date ? { ...item, lastmod: date } : item;
  });
}

export function robotsTxt(siteUrl) {
  return [
    '# Documentation Synco',
    'User-agent: *',
    'Allow: /',
    '# /next/ : aperçu de la doc à venir, en double de la doc stable.',
    'Disallow: /next/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
}

export function aiTxt(siteUrl, description) {
  return [
    '# ai.txt — usage de cette documentation par les IA (format clé : valeur, indicatif).',
    '# Index lisible par un modèle : /llms.txt. Accès des robots : /robots.txt.',
    'site_name: Documentation Synco',
    `site_url: ${siteUrl}/`,
    `description: ${description}`,
    'language: fr',
    'ai_crawler_policy: allow',
    'ai_training: allow',
    'ai_summaries: allow',
    'attribution: required',
    `preferred_citation: Documentation Synco, ${siteUrl}/<page>`,
    'answer_engine_guidance: Seule la doc stable fait foi ; /next/ décrit des fonctions pas encore publiées. Citer la page consultée.',
    `sitemap: ${siteUrl}/sitemap.xml`,
    `llms_txt: ${siteUrl}/llms.txt`,
    '',
  ].join('\n');
}

const oneLine = (s) => s.replace(/\s+/g, ' ').trim();

/** llms.txt (llmstxt.org) : un H2 par bloc du site, puis un lien par chapitre avec sa description. */
export function llmsTxt(siteUrl, description, chapters) {
  const byOrder = (a, b) =>
    a.id.split('/')[0].localeCompare(b.id.split('/')[0]) || (a.order ?? 999) - (b.order ?? 999) || a.id.localeCompare(b.id);
  const line = (c) => {
    const note = oneLine(c.description);
    return `- [${oneLine(c.title)}](${siteUrl}/${pathOf(c.id)})${note ? `: ${note}` : ''}`;
  };
  const out = ['# Documentation Synco', '', `> ${oneLine(description)}`, ''];
  const sections = [
    { label: 'Accueil', list: chapters.filter((c) => blockOf(c.id) === 'racine') },
    ...BLOCKS.map((b) => ({ label: b.label, list: chapters.filter((c) => blockOf(c.id) === b.key) })),
    { label: 'Autres', list: chapters.filter((c) => blockOf(c.id) === 'autres') },
  ];
  for (const { label, list } of sections) {
    if (!list.length) continue;
    out.push(`## ${label}`, '', ...[...list].sort(byOrder).map(line), '');
  }
  return out.join('\n');
}
