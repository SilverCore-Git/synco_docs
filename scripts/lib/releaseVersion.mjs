// Calcul de la prochaine version de la doc à partir des commits arrivés sur main (release.yml).
// Repris de synco_app/scripts/lib/releaseVersion.mjs, sans les plafonds du MSI Windows (propres à l'app),
// avec la règle `docs:` → patch écrite explicitement. Logique pure, sans git : testée par releaseVersion.test.mjs.

const SEMVER = /^(\d+)\.(\d+)\.(\d+)$/;

export const BUMPS = ['patch', 'minor', 'major'];

export function parseVersion(raw) {
  const m = SEMVER.exec(String(raw ?? '').trim().replace(/^v/, ''));
  if (!m) throw new Error(`Version invalide : « ${raw} » (attendu X.Y.Z)`);
  return m.slice(1).map(Number);
}

/**
 * Niveau de bump d'un commit (sujet + corps).
 *  - major : `type!:` / `type(scope)!:` ou `BREAKING CHANGE` dans le corps
 *  - minor : `feat:` / `feat(scope):`, ou merge d'une branche feat/… ou feature/…
 *  - patch : `docs:`, `fix:` et tout le reste (chore, refactor, commits libres, merges de docs/…)
 */
export function classifyCommit(subject, body = '') {
  const s = String(subject ?? '').trim();
  if (/^\w+(\([^)]*\))?!:/.test(s) || /^BREAKING[ -]CHANGE:/m.test(body)) return 'major';
  if (/^feat(\([^)]*\))?:/i.test(s)) return 'minor';
  if (/^Merge (pull request #\d+ from [^/\s]+\/|branch ')(feat|feature)\//i.test(s)) return 'minor';
  if (/^(docs|fix)(\([^)]*\))?:/i.test(s)) return 'patch';
  return 'patch';
}

/** Le bump le plus fort de la liste de commits ({ subject, body }). Aucun commit → patch. */
export function bumpFromCommits(commits) {
  let level = 0;
  for (const c of commits) level = Math.max(level, BUMPS.indexOf(classifyCommit(c.subject, c.body)));
  return BUMPS[level];
}

export function bumpVersion(current, bump) {
  const [major, minor, patch] = parseVersion(current);
  const next =
    bump === 'major' ? [major + 1, 0, 0]
    : bump === 'minor' ? [major, minor + 1, 0]
    : bump === 'patch' ? [major, minor, patch + 1]
    : null;
  if (!next) throw new Error(`Bump inconnu : « ${bump} » (patch | minor | major)`);
  return next.join('.');
}

/** Version initiale de la doc, quand aucun tag vX.Y.Z n'existe encore. */
export const INITIAL_VERSION = '1.0.0';
