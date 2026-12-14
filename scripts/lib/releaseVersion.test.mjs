// node --test scripts/lib/releaseVersion.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bumpFromCommits, bumpVersion, classifyCommit } from './releaseVersion.mjs';

test('classifyCommit', () => {
  assert.equal(classifyCommit('docs(socle): chapitre organisations'), 'patch');
  assert.equal(classifyCommit('docs: coquille'), 'patch');
  assert.equal(classifyCommit('fix(check): lien mal résolu'), 'patch');
  assert.equal(classifyCommit('feat(synco-ai): domaine réécrit'), 'minor');
  assert.equal(classifyCommit('Merge pull request #3 from SilverCore-Git/feat/docs-fondations'), 'minor');
  assert.equal(classifyCommit('Merge pull request #4 from SilverCore-Git/docs/socle'), 'patch');
  assert.equal(classifyCommit('docs!: identifiants de chapitres renommés'), 'major');
  assert.equal(classifyCommit('docs: x', 'détail\n\nBREAKING CHANGE: ids renommés'), 'major');
  assert.equal(classifyCommit('featuring: pas une feature'), 'patch');
});

test('bumpFromCommits prend le niveau le plus fort', () => {
  assert.equal(bumpFromCommits([]), 'patch');
  assert.equal(bumpFromCommits([{ subject: 'docs: a' }, { subject: 'feat(x): b' }]), 'minor');
  assert.equal(bumpFromCommits([{ subject: 'feat: a' }, { subject: 'docs!: b' }]), 'major');
});

test('bumpVersion', () => {
  assert.equal(bumpVersion('1.0.0', 'patch'), '1.0.1');
  assert.equal(bumpVersion('v1.0.7', 'minor'), '1.1.0');
  assert.equal(bumpVersion('1.4.2', 'major'), '2.0.0');
  assert.equal(bumpVersion('1.255.0', 'minor'), '1.256.0');
  assert.throws(() => bumpVersion('1.0.0-dev.3', 'patch'), /invalide/);
  assert.throws(() => bumpVersion('1.0.0', 'auto'), /Bump inconnu/);
});
