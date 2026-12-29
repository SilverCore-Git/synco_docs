// La fenêtre de passage à la nouvelle version du chiffrement : chapitre 01-prise-en-main/nouveau-chiffrement.md.
import type { Scene } from '../../scene';
import { ago, DAY, HOUR, inFuture } from '../../fixtures';
import { setCaptureDevices } from '../../mocks/e2eeDevices';
import { blankRoute, buttonWith, sleep, waitFor } from './_data';

const device = (id: string, name: string, extra: Record<string, unknown> = {}) => ({
  id, name, platform: 'web', publicKey: '{}', certificate: '', createdAt: ago(60 * DAY), lastUsedAt: ago(3 * HOUR),
  certified: true, ready: true, isThisDevice: false, ...extra,
});

const scene: Scene = {
  id: 'migration-chiffrement',
  dir: '01-prise-en-main',
  route: blankRoute,
  // router.ts d'abord : importée seule, la fenêtre tombe dans un import circulaire.
  extras: [() => import('@/router').then(() => import('@/components/e2ee/V5MigrationDialog.vue'))],
  viewport: { width: 900, height: 700 },
  setup() {
    setCaptureDevices([
      device('d-firefox', 'Firefox — portable bureau', { isThisDevice: true }),
      device('d-desktop', 'Synco pour Windows — poste chantier'),
      device('d-old', 'Ancienne tablette', { platform: 'android', ready: false }),
    ] as any, 'web-pin');
  },
  api: [
    ['/api/e2ee/v5/migration', { open: true, opensAt: ago(12 * DAY), deadline: inFuture(18 * DAY), deadlinePassed: false, version: 'v4', forced: false }],
  ],
  async prepare() {
    await waitFor(() => document.querySelector('.facts li:nth-child(3)'));
    await sleep(500);
  },
  annotations: [
    { n: 1, target: () => document.querySelector<HTMLElement>('.facts'), pad: 10, corner: 'tr' },
    { n: 2, target: () => buttonWith('Plus tard'), pad: 4, corner: 'tl' },
    { n: 3, target: () => buttonWith('Migrer'), pad: 4, corner: 'tr' },
  ],
};

export default scene;
