// node --test scripts/lib/docs.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { splitFrontmatter, stripFrontmatter } from './frontmatter.mjs';
import { extractHeadings, extractLinks, extractSection, findRawHtml, headingText, slugify } from './markdown.mjs';
import { checkDocs, loadDocs, manifestEntry } from './docs.mjs';
import { createTarGz, readTarGz } from './tar.mjs';

test('frontmatter : valeurs, listes, commentaires', () => {
  const { data, body } = splitFrontmatter(`---
title: Rejoindre une organisation
description: "Accepter un lien : choisir, passer de l'une à l'autre."
order: 4
group: Démarrer
audience: [membre]            # membre | admin-org
module: socle
keywords: [invitation, changer d'organisation, "a, b", 'c''d']
updated: 2026-12-01
---

# Rejoindre une organisation
`);
  assert.deepEqual(data, {
    title: 'Rejoindre une organisation',
    description: "Accepter un lien : choisir, passer de l'une à l'autre.",
    order: 4,
    group: 'Démarrer',
    audience: ['membre'],
    module: 'socle',
    keywords: ['invitation', "changer d'organisation", 'a, b', "c'd"],
    updated: '2026-12-01',
  });
  assert.equal(body.trim(), '# Rejoindre une organisation');
});

test('frontmatter : liste en bloc, absence, retrait', () => {
  assert.deepEqual(splitFrontmatter('---\nkeywords:\n  - a\n  - b c\n---\n').data, { keywords: ['a', 'b c'] });
  assert.equal(splitFrontmatter('# Titre\n\n---\n').data, null);
  assert.equal(stripFrontmatter('---\ntitle: X\n---\n\n# X\n'), '# X\n');
  assert.throws(() => splitFrontmatter('---\nn\'importe quoi\n---\n'), /clé: valeur/);
  assert.throws(() => splitFrontmatter('---\ntitle: Chiffrement : config\n---\n'), /entre guillemets/);
  assert.throws(() => splitFrontmatter('---\nkeywords: [mention, @, here]\n---\n'), /caractère réservé/);
  assert.deepEqual(splitFrontmatter('---\nkeywords: [mention, "@"]\n---\n').data.keywords, ['mention', '@']);
  assert.equal(splitFrontmatter('---\ntitle: "Chiffrement : config"\n---\n').data.title, 'Chiffrement : config');
});

test('slugify et texte des titres comme VitePress', () => {
  assert.equal(slugify("Régler l'organisation en parlant à Synco AI"), 'regler-l-organisation-en-parlant-a-synco-ai');
  assert.equal(slugify('1. Démarrage'), '_1-demarrage');
  assert.equal(slugify('Que se passe-t-il si j’oublie mon PIN ?'), 'que-se-passe-t-il-si-j-oublie-mon-pin');
  assert.equal(headingText('Le **PIN** et `docs.lock` [lien](a.md)'), 'Le PIN et docs.lock lien');
});

test('titres : ancres uniques, code ignoré, ancre explicite', () => {
  const h = extractHeadings('# A\n\n## Étapes\n\n```\n## pas un titre\n```\n\n## Étapes\n\n### Perso {#mon-id}\n');
  assert.deepEqual(h.map((x) => [x.level, x.anchor]), [[1, 'a'], [2, 'etapes'], [2, 'etapes-1'], [3, 'mon-id']]);
});

test('section : jusqu’au titre suivant de même niveau', () => {
  const body = '# T\n\nintro\n\n## Un\n\ntexte\n\n### Sous\n\ndétail\n\n## Deux\n\nfin\n';
  assert.equal(extractSection(body, 'un'), '## Un\n\ntexte\n\n### Sous\n\ndétail');
  assert.equal(extractSection(body, 'deux'), '## Deux\n\nfin');
  assert.equal(extractSection(body, 'absent'), null);
});

test('liens et HTML brut hors code', () => {
  assert.deepEqual(extractLinks('[a](b.md#c) `[x](y.md)` ![i](img.png)').map((l) => l.target), ['b.md#c', 'img.png']);
  assert.equal(findRawHtml('Texte <br> ici').length, 1);
  assert.equal(findRawHtml('Voir <https://synco.one> et `<div>`').length, 0);
  assert.equal(findRawHtml('```html\n<div></div>\n```').length, 0);
  assert.equal(findRawHtml('<!-- commentaire -->').length, 1);
});

function fixture(files) {
  const dir = mkdtempSync(path.join(tmpdir(), 'synco-docs-'));
  for (const [rel, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    writeFileSync(path.join(dir, rel), text);
  }
  return dir;
}

const FM = (title, extra = '') => `---
title: ${title}
description: Une description.
order: 1
group: Démarrer
audience: [membre]
module: socle
keywords: []
updated: 2026-12-14
${extra}---

# ${title}
`;

test('check : chapitre conforme, erreurs, ancien chapitre toléré', () => {
  const dir = fixture({
    'a/ok.md': `${FM('Bon')}\n## Section\n\nVoir [b](../b.md#section-b) et [ici](#section).\n`,
    'b.md': `${FM('Titre B')}\n## Section B\n`,
    'c.md': `${FM('Annoncé').replace('# Annoncé', '# Autre')}\n[x](manque.md) [y](b.md#nope) [z](/abs.md) <div>\n`,
    'd.md': FM('Typé').replace('order: 1', 'order: -1').replace('audience: [membre]', 'audience: [chef]'),
    'ancien.md': '# Ancien\n\n[cassé](nulle-part.md) <b>gras</b>\n',
    '_meta/plan.md': 'non vérifié <div>',
  });
  try {
    const { errors, warnings } = checkDocs(dir);
    const e = errors.join('\n');
    assert.match(e, /c\.md:12 : « # Autre » différent de title « Annoncé »/);
    assert.match(e, /lien cassé « manque\.md »/);
    assert.match(e, /ancre « #nope » absente de b\.md/);
    assert.match(e, /lien absolu/);
    assert.match(e, /HTML brut interdit/);
    assert.match(e, /order : entier ≥ 0/);
    assert.match(e, /audience : « chef » inconnu/);
    assert.doesNotMatch(e, /ok\.md|ancien\.md|_meta/);
    assert.ok(warnings.some((w) => w.startsWith('ancien.md : ancien chapitre')));
    assert.ok(warnings.some((w) => /ancien\.md:3 : lien cassé/.test(w)));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('check : ids en conflit de casse', () => {
  const dir = fixture({ 'Guide.md': FM('Guide'), 'guide/x.md': FM('X'), 'guide.md': FM('guide') });
  try {
    const { errors } = checkDocs(dir);
    assert.ok(errors.some((e) => /en conflit/.test(e)), errors.join('\n'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('manifest : entrée de chapitre, ancien chapitre', () => {
  const dir = fixture({ 'x/y.md': `${FM('Y')}\n## Sous-titre\n`, 'securite/z.md': '# Zed\n' });
  try {
    const [y, z] = loadDocs(dir).sort((a, b) => a.id.localeCompare(b.id)).reverse();
    assert.deepEqual(manifestEntry(y), {
      id: 'x/y', title: 'Y', description: 'Une description.', group: 'Démarrer', order: 1, module: 'socle',
      audience: ['membre'], keywords: [],
      headings: [{ level: 1, text: 'Y', anchor: 'y' }, { level: 2, text: 'Sous-titre', anchor: 'sous-titre' }],
    });
    assert.equal(manifestEntry(z).title, 'Zed');
    assert.equal(manifestEntry(z).module, 'securite');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('tar : aller-retour, déterminisme, chemins longs', () => {
  const long = `${'d'.repeat(60)}/${'e'.repeat(60)}/f.md`;
  const entries = [{ path: 'b.md', data: 'é'.repeat(700) }, { path: 'a/manifest.json', data: '{}' }, { path: long, data: '' }];
  const gz = createTarGz(entries, 1765700000);
  assert.deepEqual(createTarGz([...entries].reverse(), 1765700000), gz);
  const back = readTarGz(gz);
  assert.deepEqual(back.map((e) => e.path), ['a/manifest.json', 'b.md', long]);
  assert.equal(back[1].data.toString('utf8'), 'é'.repeat(700));
});
