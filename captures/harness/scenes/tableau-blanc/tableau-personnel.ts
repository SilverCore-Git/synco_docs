// Un tableau blanc personnel dans sa fenêtre flottante, au-dessus de l'accueil :
// chapitre 07-tableau-blanc/tableaux-personnels.md.
import type { Scene } from '../../scene';
import { ORG_ID, ago, HOUR, DAY } from '../../fixtures';
import { setCaptureBoards } from '../../mocks/boardController';
import accueil from '../prise-en-main/accueil';
import { sleep, waitFor } from '../prise-en-main/_data';

let n = 0;
const base = (type: string, x: number, y: number, w: number, h: number, extra: Record<string, unknown> = {}) => ({
  id: `el-${++n}`, type, x, y, width: w, height: h, angle: 0, strokeColor: '#1e1e1e', backgroundColor: 'transparent',
  fillStyle: 'solid', strokeWidth: 2, strokeStyle: 'solid', roughness: 1, opacity: 100, groupIds: [], frameId: null,
  roundness: { type: 3 }, seed: n * 97, version: 1, versionNonce: n * 31, isDeleted: false, boundElements: null,
  updated: 1, link: null, locked: false, ...extra,
});
const box = (x: number, y: number, label: string, color: string) => [
  base('rectangle', x, y, 200, 80, { backgroundColor: color }),
  base('text', x + 16, y + 26, 168, 25, { text: label, originalText: label, fontSize: 20, fontFamily: 5, textAlign: 'center', verticalAlign: 'middle', containerId: null, autoResize: true, lineHeight: 1.25, roundness: null }),
];
const arrow = (x: number, y: number, w: number) => base('arrow', x, y, w, 0, { points: [[0, 0], [w, 0]], startArrowhead: null, endArrowhead: 'arrow', roundness: { type: 2 } });

const scene1 = JSON.stringify({
  type: 'excalidraw', version: 2, source: 'https://app.synco.one',
  elements: [
    ...box(40, 60, 'Visite technique', '#a5d8ff'), arrow(250, 100, 70),
    ...box(330, 60, 'Étude & devis', '#ffec99'), arrow(540, 100, 70),
    ...box(620, 60, 'Pose', '#b2f2bb'),
    base('text', 40, 190, 500, 25, { text: 'Délai cible : 6 semaines de la visite à la mise en service', originalText: 'Délai cible : 6 semaines de la visite à la mise en service', fontSize: 16, fontFamily: 5, textAlign: 'left', verticalAlign: 'top', containerId: null, autoResize: true, lineHeight: 1.25, roundness: null }),
  ],
  appState: { gridSize: 20, gridStep: 5, gridModeEnabled: false, viewBackgroundColor: '#ffffff' }, files: {},
});
const empty = JSON.stringify({ type: 'excalidraw', version: 2, source: 'https://app.synco.one', elements: [], appState: { viewBackgroundColor: '#ffffff' }, files: {} });

const scene: Scene = {
  ...accueil,
  id: 'tableau-personnel',
  dir: '07-tableau-blanc',
  extras: [() => import('@/components/whiteboard/WhiteboardHost.vue')],
  viewport: { width: 1440, height: 900 },
  setup() {
    accueil.setup?.();
    setCaptureBoards([
      { id: 'wb-1', title: 'Parcours client — toiture', updatedAt: ago(2 * HOUR), json: scene1 },
      { id: 'wb-2', title: 'Implantation chantier Bréval', updatedAt: ago(DAY), json: empty },
      { id: 'wb-3', title: 'Idées salon Énergie 2027', updatedAt: ago(6 * DAY), json: empty },
    ]);
  },
  async prepare() {
    await accueil.prepare?.();
    const { default: useWhiteboardLauncher } = await import('@/composables/useWhiteboardLauncher');
    await useWhiteboardLauncher().openWhiteboard({ orgId: ORG_ID });
    await waitFor(() => document.querySelector('.wb-floating .excalidraw'), 20000);
    await sleep(2500);
  },
  annotations: [
    { n: 1, target: '.wb-floating [aria-label="Masquer la liste des tableaux"]', pad: 4, corner: 'tl' },
    { n: 2, target: () => [...document.querySelectorAll<HTMLElement>('.wb-floating button')].find((b) => b.textContent?.trim() === 'Nouveau tableau') ?? null, pad: 4, corner: 'tr' },
    { n: 3, target: () => [...document.querySelectorAll<HTMLElement>('.wb-floating .board-list button, .wb-floating .board-list li')].filter((e) => /Parcours|Implantation|Idées/.test(e.textContent ?? '') && !e.querySelector('li')), pad: 4, corner: 'tl' },
    { n: 4, target: () => ['Détacher dans une fenêtre séparée', 'Réduire le tableau blanc', 'Agrandir', 'Fermer le tableau blanc'].map((l) => document.querySelector<HTMLElement>(`.wb-floating [aria-label="${l}"]`)).filter((e): e is HTMLElement => !!e), pad: 4, corner: 'tr' },
    { n: 5, target: () => document.querySelector<HTMLElement>('.wb-floating .excalidraw .App-toolbar, .wb-floating .excalidraw .Island.App-toolbar') ?? document.querySelector<HTMLElement>('.wb-floating .excalidraw [class*="shapes-section"]'), pad: 4, corner: 'tr' },
  ],
};

export default scene;
