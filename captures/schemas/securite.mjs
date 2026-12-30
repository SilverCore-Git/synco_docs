// Schémas du chiffrement pour les fiches de `docs/securite/`, compte v4 sauf mention contraire.
// Chaque affirmation est vérifiée dans le code et reprise dans le texte de la fiche.

const dir = 'securite';
const M = { anchor: 'middle' };

export default [
  {
    id: 'schema-ouvrir-mes-cles', dir, height: 834,
    draw: (p) => [
      ...[
        ['Un appareil', 'déjà connecté', 'avec son verrou', p.devices],
        ['La clé de', 'récupération', '56 caractères', p.recoveryKey],
        ['Le code PIN de', 'récupération', 'si vous l’activez', p.recoveryPin],
      ].flatMap(([a, b, s, icon], k) => {
        const x = 24 + k * 203, m = x + 93;
        return [p.rect(x, 24, 186, 234, p.c.card), icon(m, 42), p.text(m, 164, a, { ...M, weight: 650 }), p.text(m, 190, b, { ...M, weight: 650 }), p.text(m, 230, s, { ...M, fill: p.c.soft }), p.arrow(m, 266, m, 316)];
      }),
      p.rect(24, 324, 592, 112, p.c.card), p.key(52, 355, { scale: 1.9, head: 'clover' }),
      p.text(204, 372, 'Clé de compte', { weight: 650, title: true, size: 26 }), p.text(204, 404, 'Elle ouvre vos deux clés d’identité.', { fill: p.c.soft }),
      ...[['Clé de chiffrement', 'ouvre les clés reçues', 'diamond'], ['Clé de signature', 'prouve que c’est vous', 'shield']].flatMap(([t, s, head], k) => {
        const x = 24 + k * 304;
        return [p.arrow(x + 144, 444, x + 144, 494), p.rect(x, 502, 288, 154, p.c.card), p.key(x + 28, 526, { scale: 1.4, head }), p.text(x + 24, 602, t, { weight: 650, title: true, size: 22 }), p.text(x + 24, 632, s, { fill: p.c.soft })];
      }),
      p.rect(24, 680, 592, 130, p.c.card), p.server(48, 717), p.text(124, 726, 'Serveurs de Synco', { weight: 650, title: true, size: 22 }),
      p.text(124, 756, 'Ils les gardent', { fill: p.c.soft }), p.text(124, 782, 'enfermées.', { fill: p.c.soft }),
      ...['clover', 'diamond', 'shield'].map((head, k) => p.sealed(338 + k * 90, 712, { head })),
    ],
  },
  {
    id: 'schema-ce-que-mes-cles-ouvrent', dir, height: 776,
    draw: (p) => [
      p.rect(24, 24, 592, 112, p.c.card), p.key(56, 55, { scale: 1.9, head: 'diamond' }),
      p.text(204, 72, 'Clé de chiffrement', { weight: 650, title: true, size: 26 }), p.text(204, 104, 'Elle ouvre chaque cadenas.', { fill: p.c.soft }),
      p.arrow(351, 144, 351, 232),
      p.rect(24, 160, 304, 438, p.c.card), p.server(40, 180, { scale: 0.62 }), p.text(88, 205, 'Serveurs de Synco', { weight: 650, title: true, size: 22 }),
      p.rect(374, 160, 242, 438, p.c.card), p.laptop(396, 183, 38, 25), p.text(450, 205, 'Votre appareil', { weight: 650, title: true, size: 22 }),
      ...[
        ['Clé de salon', 'une par salon', 'Messages et fichiers'],
        ['Clé d’espace', 'une par espace', 'Fichiers'],
        ['Messages privés', 'plusieurs clés', 'Textes et fichiers'],
        ['Discussion IA', 'si elle est chiffrée', 'Échanges avec l’IA'],
      ].flatMap(([a, b, open], k) => {
        const y = 248 + k * 86;
        return [p.sealed(40, y), p.text(136, y + 30, a, { weight: 650 }), p.text(136, y + 56, b, { fill: p.c.soft }), p.arrow(334, y + 37, 368, y + 37), p.open(384, y + 14, 222, open)];
      }),
      p.rect(24, 618, 592, 134, p.c.card), p.key(54, 660, { scale: 1.9, head: 'shield' }),
      p.text(204, 662, 'Clé de signature', { weight: 650, title: true, size: 26 }), p.text(204, 694, 'Elle prouve ce qui vient de vous :', { fill: p.c.soft }), p.text(204, 722, 'messages, appareils, clés créées.', { fill: p.c.soft }),
    ],
  },
];
