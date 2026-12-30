// Éléments de dessin communs aux schémas du site (SVG, 640 de large).
// Règle : le vert (accent) est réservé aux clés et à ce qu'elles rendent lisible. Rien d'autre n'est vert.

export const THEMES = {
  light: { bg: '#ecece8', card: '#ffffff', shut: '#d5d5ce', cell: '#8d928e', ink: '#0f1412', soft: '#4a504c', accent: '#22d89a', onAccent: '#0f1412', device: '#26302c', screen: '#ffffff', vault: '#0f1412', shackle: '#0f1412' },
  dark: { bg: '#26262b', card: '#36363d', shut: '#1b1b1f', cell: '#6e6e78', ink: '#f2f2f3', soft: '#b9b9c0', accent: '#22d89a', onAccent: '#0f1412', device: '#a3a3ab', screen: '#1b1b1f', vault: '#0e0e11', shackle: '#a3a3ab' },
};

/** Tirage fixe (mulberry32) : le même dessin à chaque production. */
const dice = (seed) => () => { let t = (seed += 0x6d2b79f5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/**
 * Têtes de clé. `round` : clé de contenu (salon, espace, message…) ; `square` : la même, renouvelée ;
 * `clover` : clé de compte ; `diamond` : clé de chiffrement du compte ; `shield` : clé de signature du compte.
 */
const lobe = (x, y, r, h) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0zM${x - h} ${y}a${h} ${h} 0 1 0 ${2 * h} 0a${h} ${h} 0 1 0 ${-2 * h} 0z`;
const HEADS = {
  round: 'M13 0a13 13 0 1 0 0 26a13 13 0 0 0 0-26zm0 8a5 5 0 1 1 0 10a5 5 0 0 1 0-10z',
  square: 'M4 0h18a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4zm4 8v10h10V8z',
  clover: lobe(9, 5, 7.5, 2.8) + lobe(9, 21, 7.5, 2.8) + lobe(18, 13, 7.5, 2.8),
  diamond: 'M13-3L29 13L13 29L-3 13zM13 7L7 13L13 19L19 13z',
  shield: 'M13-2L27 2v10c0 9-6 14-14 17c-8-3-14-8-14-17V2zM13 6l-6 2v4c0 4 2 7 6 9c4-2 6-5 6-9V8z',
};

export function pen(c) {
  const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  const p = {
    c,
    rect: (x, y, w, h, fill, r = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`,
    text: (x, y, s, { size = 20, weight = 500, fill = c.ink, anchor = 'start', title = false } = {}) =>
      `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${title ? ' class="titre"' : ''}>${esc(s)}</text>`,
    /** Clé dessinée dans une boîte de 64 × 26 (à l'échelle 1). `head` distingue les clés, voir HEADS. */
    key: (x, y, { scale = 1, fill = c.accent, head = 'round' } = {}) =>
      `<g transform="translate(${x} ${y}) scale(${scale})" fill="${fill}"><path fill-rule="${head === 'clover' ? 'nonzero' : 'evenodd'}" d="${HEADS[head]}"/><path d="M23 10h39a2 2 0 0 1 2 2v11h-7v-7h-5v5h-7v-5H23z"/></g>`,
    /** Cadenas de 28 × 36. */
    lock: (x, y, { scale = 1, fill = c.ink } = {}) =>
      `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M6 17v-6a8 8 0 0 1 16 0v6" fill="none" stroke="${fill}" stroke-width="4.5"/><rect y="15" width="28" height="21" rx="5" fill="${fill}"/></g>`,
    /** Message lisible. */
    open: (x, y, w, s) => p.rect(x, y, w, 46, c.accent, 16) + p.text(x + w / 2, y + 30, s, { fill: c.onAccent, weight: 600, anchor: 'middle' }),
    /** Le même message, fermé : cadenas et cases illisibles (tirage fixe). */
    shut: (x, y, w, { fill = c.shut, seed = 7, lock = true } = {}) => {
      let out = p.rect(x, y, w, 46, fill, 16);
      const roll = dice(seed);
      if (lock) out += p.lock(x + 15, y + 10, { scale: 0.72, fill: c.ink });
      for (let cx = x + (lock ? 48 : 18); cx < x + w - 22; cx += 13) for (let r = 0; r < 2; r++) {
        if (roll() < 0.78) out += `<rect x="${cx}" y="${y + 12 + r * 13}" width="9" height="9" rx="2" fill="${c.cell}"/>`;
      }
      return out;
    },
    /** Clé enfermée : ce qui circule quand on transmet une clé. */
    sealed: (x, y, { head = 'round' } = {}) =>
      `<path d="M${x + 24} ${y + 20}v-8a16 16 0 0 1 32 0v8" fill="none" stroke="${c.shackle}" stroke-width="6"/>` + p.rect(x, y + 18, 80, 44, c.vault, 10) + p.key(x + 14, y + 29, { scale: 0.82, head }),
    /** Flèche droite, tête pleine. */
    arrow: (x1, y1, x2, y2, color = c.soft) => {
      const a = Math.atan2(y2 - y1, x2 - x1), dx = Math.cos(a), dy = Math.sin(a), bx = x2 - dx * 14, by = y2 - dy * 14;
      return `<path d="M${x1} ${y1}L${bx} ${by}" stroke="${color}" stroke-width="4"/><path d="M${x2} ${y2}L${bx - dy * 9} ${by + dx * 9}L${bx + dy * 9} ${by - dx * 9}z" fill="${color}"/>`;
    },
    laptop: (x, y, w, h) => {
      const b = Math.min(8, w * 0.08), o = Math.min(14, w * 0.12), f = Math.min(12, w * 0.12);
      return p.rect(x, y, w, h, c.device, o) + p.rect(x + b, y + b, w - 2 * b, h - 2 * b, c.screen, o / 2) + `<path d="M${x - o} ${y + h + 3}h${w + 2 * o}l-${f} ${f}h-${w + 2 * o - 2 * f}z" fill="${c.device}"/>`;
    },
    phone: (x, y, w, h) => {
      const b = Math.min(8, w * 0.09), o = Math.min(22, w * 0.18);
      return p.rect(x, y, w, h, c.device, o) + p.rect(x + b, y + b, w - 2 * b, h - 2 * b, c.screen, o - b);
    },
    /** Serveur, 56 × 56 : le même partout où Synco garde ou transporte quelque chose. */
    server: (x, y, { scale = 1 } = {}) =>
      `<g transform="translate(${x} ${y}) scale(${scale})">${[0, 20, 40].map((r) => p.rect(0, r, 56, 16, c.device, 4) + `<circle cx="10" cy="${r + 8}" r="3" fill="${c.card}"/>` + p.rect(30, r + 6, 18, 4, c.card, 2)).join('')}</g>`,
    /** Les trois accès au compte, centrés sur `m`, dans une boîte de 82 de haut. */
    devices: (m, y) => p.laptop(m - 62, y + 8, 88, 58) + p.phone(m + 36, y + 8, 42, 74),
    recoveryKey: (m, y) => p.rect(m - 34, y, 68, 82, c.ink, 8) + [0, 1, 2, 3].map((l) => p.rect(m - 22, y + 14 + l * 15, l === 3 ? 26 : 44, 6, c.card, 3)).join(''),
    recoveryPin: (m, y) => p.rect(m - 62, y + 18, 124, 48, c.ink, 12) + [0, 1, 2, 3].map((d) => `<circle cx="${m - 36 + d * 24}" cy="${y + 42}" r="7" fill="${c.card}"/>`).join(''),
    person: (x, y, initials, { r = 28, fill = c.ink, ink = c.card } = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>` + p.text(x, y + 7, initials, { fill: ink, weight: 650, anchor: 'middle' }),
    qr: (x, y, size) => {
      const n = 19, u = size / n, roll = dice(21); let out = '';
      const eye = (cx, cy) => `<path fill-rule="evenodd" fill="${c.ink}" d="M${x + cx * u} ${y + cy * u}h${7 * u}v${7 * u}h-${7 * u}zM${x + (cx + 1) * u} ${y + (cy + 1) * u}v${5 * u}h${5 * u}v-${5 * u}z"/>` + `<rect x="${x + (cx + 2) * u}" y="${y + (cy + 2) * u}" width="${3 * u}" height="${3 * u}" fill="${c.ink}"/>`;
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) {
        if ((r < 8 && (k < 8 || k > 10)) || (r > 10 && k < 8) || roll() < 0.5) continue;
        out += `<rect x="${x + k * u}" y="${y + r * u}" width="${u + 0.3}" height="${u + 0.3}" fill="${c.ink}"/>`;
      }
      return out + eye(0, 0) + eye(12, 0) + eye(0, 12);
    },
  };
  return p;
}
