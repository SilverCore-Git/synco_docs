// Schémas du chiffrement de bout en bout, pour les pages utilisateur de « Prise en main ».
// Chaque affirmation est reprise dans le texte de la page : l'archive lue par Synco AI n'a pas les images.

const dir = '01-prise-en-main';
const M = { anchor: 'middle' };

export default [
  {
    id: 'schema-trajet-message', dir, height: 490,
    draw: (p) => [
      p.laptop(38, 24, 252, 158), p.text(164, 72, 'Votre appareil', { ...M, weight: 650, title: true }), p.open(66, 100, 196, 'Réunion à 14 h'),
      p.phone(368, 24, 234, 174), p.text(485, 72, 'Celui de Karim', { ...M, weight: 650, title: true }), p.open(387, 100, 196, 'Réunion à 14 h'),
      p.arrow(60, 216, 60, 318), p.lock(78, 246), p.text(118, 272, 'Fermé avant l’envoi'),
      p.arrow(394, 318, 394, 216), p.key(412, 254, { scale: 0.8 }), p.text(474, 272, 'Ouvert ici'),
      p.rect(24, 330, 592, 136, p.c.card), p.text(48, 374, 'Serveurs de Synco', { weight: 650, title: true, size: 22 }),
      p.text(48, 406, 'Ils transportent', { fill: p.c.soft }), p.text(48, 434, 'le message fermé.', { fill: p.c.soft }), p.shut(300, 375, 292),
    ],
  },
  {
    id: 'schema-cle-salon', dir, height: 540,
    draw: (p) => [
      p.rect(24, 24, 592, 158, p.c.card), p.text(48, 68, 'Salon Chantiers', { weight: 650, title: true, size: 22 }), p.key(48, 94, { scale: 2 }),
      p.shut(300, 48, 216, { seed: 3 }), p.shut(340, 104, 252, { seed: 11 }),
      p.text(320, 224, 'Chacun reçoit sa copie de la clé,', M), p.text(320, 252, 'dans un cadenas que lui seul peut ouvrir.', M),
      ...[['CR', 'Camille'], ['KH', 'Karim'], ['IB', 'Inès'], ['…', 'Et les autres']].flatMap(([i, n], k) => {
        const x = 24 + k * 152, m = x + 68;
        return [p.arrow(m, 274, m, 316), p.sealed(m - 40, 322), p.rect(x, 402, 136, 114, p.c.card), p.person(m, 446, i), p.text(m, 500, n, { ...M, weight: 600 })];
      }),
    ],
  },
  {
    id: 'schema-acces-cles', dir, height: 610,
    draw: (p) => [
      p.rect(24, 24, 592, 132, p.c.card), p.key(52, 60, { scale: 2.2 }), p.text(224, 82, 'Vos clés', { weight: 650, title: true, size: 26 }),
      p.text(224, 116, 'Elles ouvrent vos messages.', { fill: p.c.soft }),
      ...[
        ['Un appareil', 'déjà connecté', 'avec son verrou', (m) => p.laptop(m - 62, 254, 88, 58) + p.phone(m + 36, 254, 42, 74)],
        ['La clé de', 'récupération', '56 caractères', (m) => p.rect(m - 34, 246, 68, 82, p.c.ink, 8) + [0, 1, 2, 3].map((l) => p.rect(m - 22, 260 + l * 15, l === 3 ? 26 : 44, 6, p.c.card, 3)).join('')],
        ['Le code PIN de', 'récupération', 'si vous l’activez', (m) => p.rect(m - 62, 264, 124, 48, p.c.ink, 12) + [0, 1, 2, 3].map((d) => `<circle cx="${m - 36 + d * 24}" cy="288" r="7" fill="${p.c.card}"/>`).join('')],
      ].flatMap(([a, b, s, icon], k) => {
        const x = 24 + k * 203, m = x + 93;
        return [p.arrow(m, 220, m, 164), p.rect(x, 228, 186, 234, p.c.card), icon(m), p.text(m, 368, a, { ...M, weight: 650 }), p.text(m, 394, b, { ...M, weight: 650 }), p.text(m, 434, s, { ...M, fill: p.c.soft })];
      }),
      p.rect(24, 486, 592, 100, p.c.shut), p.lock(54, 512, { scale: 1.3 }),
      p.text(116, 530, 'Aucun des trois ?', { weight: 650 }), p.text(116, 560, 'Personne ne peut rouvrir, pas même Synco.'),
    ],
  },
  {
    id: 'schema-nouvel-appareil', dir, height: 700,
    draw: (p) => [
      p.text(146, 50, 'Nouvel appareil', { ...M, weight: 650, title: true, size: 22 }), p.text(494, 50, 'Déjà connecté', { ...M, weight: 650, title: true, size: 22 }),
      p.rect(24, 76, 592, 208, p.c.card), p.qr(88, 98, 116), p.text(146, 256, 'affiche un QR code', M),
      p.arrow(236, 156, 426, 156), p.phone(458, 94, 72, 124), ...[[474, 128, 1, 1], [514, 128, -1, 1], [474, 184, 1, -1], [514, 184, -1, -1]].map(([x, y, a, b]) => `<path d="M${x} ${y + 12 * b}v${-12 * b}h${12 * a}" fill="none" stroke="${p.c.ink}" stroke-width="4"/>`), p.text(494, 256, 'le scanne', M),
      p.rect(24, 300, 592, 150, p.c.card), ...[146, 494].map((m) => p.rect(m - 78, 326, 156, 58, p.c.shut, 12) + p.text(m, 366, '482 913', { ...M, size: 30, weight: 650 })),
      p.rect(302, 343, 36, 7, p.c.soft, 3), p.rect(302, 358, 36, 7, p.c.soft, 3), p.text(320, 424, 'Vous vérifiez que les deux codes sont identiques.', M),
      p.rect(24, 466, 592, 210, p.c.card), p.key(98, 520, { scale: 1.5 }), p.key(446, 520, { scale: 1.5 }), p.arrow(426, 540, 378, 540), p.sealed(280, 505), p.arrow(264, 540, 212, 540),
      p.text(320, 616, 'Vos clés passent d’un appareil à l’autre.', M), p.text(320, 646, 'Synco transporte seulement le cadenas.', { ...M, fill: p.c.soft }),
    ],
  },
  {
    id: 'schema-depart-membre', dir, height: 650,
    draw: (p) => [
      p.rect(24, 24, 592, 216, p.c.card), p.text(48, 66, 'Avant : la même clé pour tous', { weight: 650, title: true, size: 22 }),
      ...[['CR', 'Camille'], ['KH', 'Karim'], ['JM', 'Julien']].flatMap(([i, n], k) => { const m = 122 + k * 198; return [p.person(m - 36, 122, i), p.key(m + 6, 110, { scale: 0.95 }), p.text(m, 190, n, { ...M, weight: 600 })]; }),
      p.arrow(320, 250, 320, 292), p.text(340, 278, 'Julien quitte le salon'),
      p.rect(24, 304, 388, 322, p.c.card), p.text(48, 346, 'Après : une nouvelle clé', { weight: 650, title: true, size: 22 }),
      ...[['CR', 'Camille'], ['KH', 'Karim']].flatMap(([i, n], k) => { const m = 122 + k * 186; return [p.person(m - 36, 402, i), p.key(m + 6, 390, { scale: 0.95, head: 'square' }), p.text(m, 470, n, { ...M, weight: 600 })]; }),
      p.open(48, 498, 340, 'Nouveaux messages'), p.open(48, 556, 340, 'Anciens messages'),
      p.rect(428, 304, 188, 322, p.c.shut), p.person(486, 402, 'JM', { fill: p.c.cell, ink: p.c.bg }), p.key(526, 390, { scale: 0.95, fill: p.c.cell }), p.text(522, 470, 'Julien', { ...M, weight: 600 }),
      p.shut(444, 498, 156, { fill: p.c.card, seed: 5 }), p.text(522, 576, 'La suite reste', M), p.text(522, 602, 'fermée pour lui.', M),
    ],
  },
  {
    id: 'schema-migration', dir, height: 650,
    draw: (p) => {
      const row = (y, icon, a, b, ok, s1, s2) => [
        p.rect(24, y, 592, 104, ok ? p.c.card : p.c.shut), icon(y),
        p.text(120, b ? y + 47 : y + 59, a, { weight: 650 }), b && p.text(120, y + 75, b, { fill: p.c.soft }),
        ok ? p.key(386, y + 41, { scale: 0.85, head: 'square' }) : p.lock(398, y + 31, { scale: 1.15 }),
        p.text(456, s2 ? y + 47 : y + 59, s1, { weight: 600 }), s2 && p.text(456, y + 75, s2, { weight: 600 }),
      ].filter(Boolean);
      return [
        p.text(48, 52, 'Avant de migrer', { weight: 650, title: true, size: 22 }), p.text(386, 52, 'Après', { weight: 650, title: true, size: 22 }),
        ...row(74, (y) => p.laptop(48, y + 28, 56, 40), 'Cet appareil', '', true, 'Rien à faire'),
        ...row(186, (y) => p.phone(57, y + 20, 38, 64), 'Un appareil préparé', 'Synco à jour, puis ouvert', true, 'Rien à faire'),
        ...row(298, (y) => p.phone(48, y + 21, 56, 62), 'Un appareil oublié', 'pas préparé à temps', false, 'QR code', 'à scanner'),
        ...row(410, (y) => p.rect(46, y + 30, 60, 44, p.c.accent, 13) + p.rect(58, y + 43, 36, 6, p.c.onAccent, 3) + p.rect(58, y + 55, 22, 6, p.c.onAccent, 3), 'Vos anciens messages', '', true, 'Toujours', 'lisibles'),
        ...row(522, (y) => p.rect(54, y + 20, 44, 62, p.c.ink, 7) + [0, 1, 2].map((l) => p.rect(63, y + 34 + l * 13, 26, 6, p.c.card, 3)).join(''), 'La clé de récupération', 'si vous en avez une', true, 'Remplacée', 'par une neuve'),
      ];
    },
  },
];
