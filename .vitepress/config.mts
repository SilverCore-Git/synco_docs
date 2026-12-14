// Site de documentation Synco (VitePress). Deux sorties construites depuis ce même dépôt (site.yml) :
//   - stable  : DOCS_BASE=/       , doc du tag app/v* le plus récent (celle embarquée par la dernière app publiée)
//   - aperçu  : DOCS_BASE=/next/  , doc de main, en avance sur l'app
// Les versions affichées dans le bandeau viennent de l'environnement au build, jamais d'un fichier commité :
//   DOCS_CHANNEL=stable|next, DOCS_VERSION=vX.Y.Z, DOCS_APP_VERSION=A.B.C
import { defineConfig, type DefaultTheme } from 'vitepress';
import type { Plugin } from 'vite';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BLOCKS, blockOf, loadDocs } from '../scripts/lib/docs.mjs';
import { aiTxt, llmsTxt, robotsTxt, siteUrlOf, withLastmod } from '../scripts/lib/site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'docs');

const base = normalizeBase(process.env.DOCS_BASE || '/');
const channel = process.env.DOCS_CHANNEL === 'next' || base === '/next/' ? 'next' : 'stable';
// URL publique de la doc stable (DOCS_SITE_URL, défaut https://docs.synco.one) : sitemap, robots.txt, ai.txt, llms.txt.
const siteUrl = siteUrlOf(process.env.DOCS_SITE_URL);
const description =
  'Documentation de Synco : messagerie chiffrée de bout en bout, vocal, Synco AI, fichiers, tâches, agenda et administration.';

function normalizeBase(b: string): string {
  const withSlashes = `/${b.replace(/^\/+|\/+$/g, '')}/`;
  return withSlashes === '//' ? '/' : withSlashes;
}

type Chapter = ReturnType<typeof loadDocs>[number];

const linkOf = (c: Chapter) => `/${c.id.replace(/(^|\/)index$/, '$1')}`;
const byOrder = (a: Chapter, b: Chapter) => (a.order ?? 999) - (b.order ?? 999) || a.id.localeCompare(b.id);

/** Chapitres d'un dossier, rangés par `group` (ordre du premier chapitre de chaque groupe) puis par `order`. */
function groupItems(chapters: Chapter[]): DefaultTheme.SidebarItem[] {
  const sorted = [...chapters].sort(byOrder);
  const groups = new Map<string, Chapter[]>();
  for (const c of sorted) {
    const g = c.group || '';
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g)!.push(c);
  }
  const item = (c: Chapter) => ({ text: c.title, link: linkOf(c) });
  if (groups.size <= 1) return sorted.map(item);
  return [...groups.entries()].map(([g, list]) =>
    g ? { text: g, collapsed: false, items: list.map(item) } : { text: 'Autres', items: list.map(item) },
  );
}

function sidebar(): DefaultTheme.SidebarItem[] {
  const chapters = loadDocs(DOCS);
  const items: DefaultTheme.SidebarItem[] = [];

  const root = chapters.filter((c) => blockOf(c.id) === 'racine' && c.id !== 'index');
  const home = chapters.find((c) => c.id === 'index');
  // Accueil (et glossaire, FAQ… à la racine de docs/) : des liens simples, sans groupe.
  if (home) items.push({ text: 'Accueil', link: '/' });
  items.push(...groupItems(root));

  for (const block of BLOCKS) {
    const dirs = block.dirs
      .map((dir) => {
        const inDir = chapters.filter((c) => c.id.startsWith(`${dir}/`));
        if (!inDir.length) return null;
        const index = inDir.find((c) => c.id === `${dir}/index`);
        const rest = inDir.filter((c) => c !== index);
        return { dir, index, rest };
      })
      .filter((d): d is NonNullable<typeof d> => d !== null);
    if (!dirs.length) continue;

    if (dirs.length === 1 && block.dirs.length === 1) {
      const { index, rest } = dirs[0];
      items.push({
        text: block.label,
        link: index ? linkOf(index) : undefined,
        collapsed: block.key === 'securite',
        items: groupItems(rest),
      });
      continue;
    }
    items.push({
      text: block.label,
      items: dirs.map(({ dir, index, rest }) => ({
        text: index?.title ?? dir.replace(/^\d+-/, '').replace(/-/g, ' '),
        link: index ? linkOf(index) : undefined,
        collapsed: true,
        items: groupItems(rest),
      })),
    });
  }
  return items;
}

/**
 * Dev seulement : VitePress met à jour ses pages quand un .md est ajouté ou supprimé, mais pas la barre latérale,
 * calculée ici au démarrage. Réécrire ce fichier à l'identique déclenche son redémarrage, barre latérale comprise.
 */
function reloadSidebarOnPageAddOrDelete(): Plugin {
  const configFile = fileURLToPath(import.meta.url);
  const isChapter = (file: string) =>
    file.endsWith('.md') && file.startsWith(DOCS + path.sep) && !file.startsWith(path.join(DOCS, '_meta') + path.sep);
  return {
    name: 'synco-reload-sidebar',
    apply: 'serve',
    configureServer(server) {
      const touch = (file: string) => {
        if (isChapter(file)) writeFileSync(configFile, readFileSync(configFile));
      };
      server.watcher.on('add', touch);
      server.watcher.on('unlink', touch);
    },
  };
}

export default defineConfig({
  lang: 'fr-FR',
  title: 'Synco',
  titleTemplate: ':title · Documentation Synco',
  description,
  base,
  srcDir: 'docs',
  srcExclude: ['_meta/**'],
  cleanUrls: true,
  appearance: 'dark',
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: `${base}favicon.webp` }],
    ['meta', { name: 'theme-color', content: '#1b1b1f' }],
    // L'aperçu /next/ double la doc stable : hors des moteurs de recherche (robots.txt l'exclut aussi).
    ...(channel === 'next' ? [['meta', { name: 'robots', content: 'noindex, nofollow' }] as [string, Record<string, string>]] : []),
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Stack+Sans+Notch:wght@400..700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400&display=swap',
      },
    ],
  ],
  vite: {
    plugins: [reloadSidebarOnPageAddOrDelete()],
  },
  // Doc stable seulement. Une entrée par page publiée, `lastmod` = champ `updated` du chapitre.
  sitemap:
    channel === 'stable'
      ? { hostname: `${siteUrl}${base}`, lastmodDateOnly: true, transformItems: (items) => withLastmod(items, loadDocs(DOCS)) }
      : undefined,
  // robots.txt, ai.txt et llms.txt à la racine du site : produits par le build stable, régénérés à chaque build.
  buildEnd(site) {
    if (channel !== 'stable') return;
    const chapters = loadDocs(DOCS);
    writeFileSync(path.join(site.outDir, 'robots.txt'), robotsTxt(siteUrl));
    writeFileSync(path.join(site.outDir, 'ai.txt'), aiTxt(siteUrl, description));
    writeFileSync(path.join(site.outDir, 'llms.txt'), llmsTxt(siteUrl, description, chapters));
  },
  markdown: {
    // Pas de HTML brut dans la doc (bun run check) : ce qui ressemble à une balise reste du texte.
    html: false,
  },
  themeConfig: {
    logo: { light: '/logo-light.webp', dark: '/logo.webp', alt: 'Synco' },
    siteTitle: 'Documentation',
    nav: [
      { text: 'Prise en main', link: '/01-prise-en-main/', activeMatch: '^/01-prise-en-main/' },
      { text: 'Sécurité', link: '/securite/README', activeMatch: '^/securite/' },
      { text: 'synco.one', link: 'https://www.synco.one' },
    ],
    sidebar: sidebar(),
    outline: { level: [2, 3], label: 'Sur cette page' },
    docFooter: { prev: 'Précédent', next: 'Suivant' },
    darkModeSwitchLabel: 'Apparence',
    lightModeSwitchTitle: 'Passer au thème clair',
    darkModeSwitchTitle: 'Passer au thème sombre',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Haut de page',
    langMenuLabel: 'Langue',
    externalLinkIcon: true,
    notFound: {
      title: 'Page introuvable',
      quote: 'Cette page n’existe pas, ou plus : la documentation a peut-être été réorganisée.',
      linkLabel: 'Retour à l’accueil',
      linkText: 'Retour à l’accueil',
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher dans la documentation' },
          modal: {
            displayDetails: 'Afficher la liste détaillée',
            resetButtonTitle: 'Effacer la recherche',
            backButtonTitle: 'Fermer la recherche',
            noResultsText: 'Aucun résultat pour',
            footer: {
              selectText: 'ouvrir',
              selectKeyAriaLabel: 'Entrée',
              navigateText: 'naviguer',
              navigateUpKeyAriaLabel: 'flèche haut',
              navigateDownKeyAriaLabel: 'flèche bas',
              closeText: 'fermer',
              closeKeyAriaLabel: 'Échap',
            },
          },
        },
      },
    },
    // Lu par le thème (VersionBanner.vue).
    synco: {
      channel,
      docsVersion: process.env.DOCS_VERSION || '',
      appVersion: process.env.DOCS_APP_VERSION || '',
      // Année du copyright, figée au build (la même au rendu serveur et dans le navigateur).
      year: new Date().getFullYear(),
    },
  } as DefaultTheme.Config & { synco: { channel: string; docsVersion: string; appVersion: string; year: number } },
});
