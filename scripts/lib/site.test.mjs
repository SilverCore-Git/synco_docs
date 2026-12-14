import { test } from 'node:test';
import assert from 'node:assert/strict';
import { siteUrlOf, pathOf, withLastmod, robotsTxt, aiTxt, llmsTxt, DEFAULT_SITE_URL } from './site.mjs';

const ch = (id, extra = {}) => ({ id, title: id, description: '', order: null, updated: '', ...extra });

test('siteUrlOf : défaut, slash final retiré, URL invalide refusée', () => {
  assert.equal(siteUrlOf(''), DEFAULT_SITE_URL);
  assert.equal(siteUrlOf('https://doc.example.org/'), 'https://doc.example.org');
  assert.equal(siteUrlOf('https://example.org/aide//'), 'https://example.org/aide');
  assert.throws(() => siteUrlOf('docs.synco.one'));
  assert.throws(() => siteUrlOf('ftp://example.org'));
});

test('pathOf : index → dossier, accueil → vide', () => {
  assert.equal(pathOf('index'), '');
  assert.equal(pathOf('01-prise-en-main/index'), '01-prise-en-main/');
  assert.equal(pathOf('01-prise-en-main/salons'), '01-prise-en-main/salons');
});

test('withLastmod : date du frontmatter, rien pour les pages sans date', () => {
  const chapters = [ch('index', { updated: '2026-12-14' }), ch('02-communication/salons', { updated: '2026-12-01' }), ch('securite/README')];
  const items = withLastmod([{ url: '' }, { url: '02-communication/salons' }, { url: 'securite/README' }], chapters);
  assert.deepEqual(items, [
    { url: '', lastmod: '2026-12-14' },
    { url: '02-communication/salons', lastmod: '2026-12-01' },
    { url: 'securite/README' },
  ]);
});

test('robots.txt : aperçu exclu, sitemap absolu', () => {
  const txt = robotsTxt('https://docs.synco.one');
  assert.match(txt, /^Disallow: \/next\/$/m);
  assert.match(txt, /^Sitemap: https:\/\/docs\.synco\.one\/sitemap\.xml$/m);
});

test('ai.txt : une paire clé : valeur par ligne', () => {
  const lines = aiTxt('https://docs.synco.one', 'Doc.').split('\n').filter((l) => l && !l.startsWith('#'));
  for (const l of lines) assert.match(l, /^[a-z_]+: \S/);
});

test('llms.txt : H1, résumé, un H2 par bloc non vide, liens absolus triés', () => {
  const txt = llmsTxt('https://docs.synco.one', 'Résumé\nsur deux lignes.', [
    ch('02-communication/salons', { title: 'Salons', order: 2, description: 'Créer\n un salon.' }),
    ch('01-prise-en-main/index', { title: 'Prise en main', order: 0 }),
    ch('index', { title: 'Accueil' }),
    ch('02-communication/messages', { title: 'Messages', order: 1 }),
  ]);
  assert.equal(
    txt,
    [
      '# Documentation Synco',
      '',
      '> Résumé sur deux lignes.',
      '',
      '## Accueil',
      '',
      '- [Accueil](https://docs.synco.one/)',
      '',
      '## Socle',
      '',
      '- [Prise en main](https://docs.synco.one/01-prise-en-main/)',
      '- [Messages](https://docs.synco.one/02-communication/messages)',
      '- [Salons](https://docs.synco.one/02-communication/salons): Créer un salon.',
      '',
    ].join('\n'),
  );
});
