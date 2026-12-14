// Frontmatter YAML des chapitres : sous-ensemble suffisant pour nos en-têtes, sans dépendance.
// Gère `clé: valeur` (texte nu ou entre guillemets, entier, date), les listes `[a, b]` et les listes `- a`,
// les commentaires ` # …` en fin de ligne. Tout le reste est une erreur explicite.

const FENCE = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

/** Sépare le frontmatter du corps. `data` vaut null quand le fichier n'en a pas. */
export function splitFrontmatter(text) {
  const m = FENCE.exec(text);
  if (!m) return { data: null, raw: null, body: text, bodyLine: 1 };
  const raw = m[1];
  return { data: parseYaml(raw), raw, body: text.slice(m[0].length), bodyLine: m[0].split('\n').length };
}

/** Retire le frontmatter (ce que l'app montre et ce que l'IA lit). */
export function stripFrontmatter(text) {
  const m = FENCE.exec(text);
  return m ? text.slice(m[0].length).replace(/^\s*\n/, '') : text;
}

function stripComment(s) {
  let quote = null;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if ((c === '"' || c === "'") && (i === 0 || /[\s[,:]/.test(s[i - 1]))) quote = c;
    else if (c === '#' && (i === 0 || /\s/.test(s[i - 1]))) return s.slice(0, i);
  }
  return s;
}

function unquote(s) {
  if (s.length >= 2 && s[0] === '"' && s.at(-1) === '"') return JSON.parse(s);
  if (s.length >= 2 && s[0] === "'" && s.at(-1) === "'") return s.slice(1, -1).replace(/''/g, "'");
  return s;
}

function scalar(raw, lineNo) {
  const s = raw.trim();
  if (s === '') return null;
  if (/^['"]/.test(s)) return unquote(s);
  // Le YAML de VitePress (js-yaml) refuse « : » dans une valeur non citée : on refuse aussi, avec la solution.
  // Caractères réservés du YAML en début de valeur non citée (@, `, !, &, *, %, |, >, {, ?) : refusés par js-yaml.
  if (/^[@`!&*%|>{?]/.test(s)) {
    throw new Error(`ligne ${lineNo} : « ${s} » commence par un caractère réservé du YAML, mettre la valeur entre guillemets`);
  }
  if (/:\s/.test(s) || s.endsWith(':')) {
    throw new Error(`ligne ${lineNo} : « ${s} » contient « : », mettre la valeur entre guillemets`);
  }
  if (/^-?\d+$/.test(s)) return Number(s);
  if (s === 'true' || s === 'false') return s === 'true';
  return s;
}

function flowList(raw, lineNo) {
  const inner = raw.trim();
  if (!inner.endsWith(']')) throw new Error(`ligne ${lineNo} : liste « [ » non fermée`);
  const items = [];
  let i = 1;
  const end = inner.length - 1;
  while (i < end) {
    while (i < end && /\s/.test(inner[i])) i++;
    if (i >= end) break;
    let item;
    if (inner[i] === '"' || inner[i] === "'") {
      const q = inner[i];
      let j = i + 1;
      while (j < end && !(inner[j] === q && inner[j + 1] !== q)) j += inner[j] === q ? 2 : 1;
      item = unquote(inner.slice(i, j + 1));
      i = j + 1;
      while (i < end && /\s/.test(inner[i])) i++;
    } else {
      let j = i;
      while (j < end && inner[j] !== ',') j++;
      item = scalar(inner.slice(i, j), lineNo);
      i = j;
    }
    if (i < end && inner[i] !== ',') throw new Error(`ligne ${lineNo} : virgule attendue dans la liste`);
    i++;
    if (item !== null && item !== '') items.push(item);
  }
  return items;
}

export function parseYaml(raw) {
  const data = {};
  const lines = raw.split(/\r?\n/);
  let listKey = null;
  lines.forEach((line, idx) => {
    const lineNo = idx + 2; // +1 pour la ligne « --- », +1 car humain
    const clean = stripComment(line).replace(/\s+$/, '');
    if (clean.trim() === '') return;
    const item = /^\s+-\s+(.*)$/.exec(clean) || /^-\s+(.*)$/.exec(clean);
    if (item && listKey) { data[listKey].push(scalar(item[1], lineNo)); return; }
    const kv = /^([A-Za-z_][\w-]*)\s*:(.*)$/.exec(clean);
    if (!kv) throw new Error(`ligne ${lineNo} : « ${line.trim()} » n'est pas de la forme clé: valeur`);
    const [, key, rest] = kv;
    if (Object.hasOwn(data, key)) throw new Error(`ligne ${lineNo} : clé « ${key} » en double`);
    const value = rest.trim();
    listKey = null;
    if (value === '') { data[key] = []; listKey = key; return; }
    data[key] = value.startsWith('[') ? flowList(value, lineNo) : scalar(value, lineNo);
  });
  return data;
}
