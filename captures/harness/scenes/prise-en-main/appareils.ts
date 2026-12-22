// La fenêtre Paramètres du compte, onglet Appareils : chapitre 01-prise-en-main/appareils-et-securite.md.
import type { Scene } from '../../scene';
import { ago, DAY, HOUR } from '../../fixtures';
import { setCaptureDevices } from '../../mocks/e2eeDevices';
import { user } from '@/assets/var';
import { privateKey } from '@/assets/utils/crypto';
import { V4_SALT_PREFIX } from '@/assets/e2eeV4/runtime';
import { blankRoute, buttonWith, settingsWindow, sleep, waitFor } from './_data';

const MIN = 60 * 1000;
const device = (id: string, name: string, platform: string, added: number, used: number | null, extra: Record<string, unknown> = {}) => ({
  id, name, platform, publicKey: '{}', certificate: '', createdAt: ago(added), lastUsedAt: used === null ? null : ago(used),
  certified: true, isThisDevice: false, ...extra,
});

const scene: Scene = {
  id: 'appareils',
  dir: '01-prise-en-main',
  route: blankRoute,
  extras: [settingsWindow('devices')],
  viewport: { width: 1280, height: 860 },
  setup() {
    // Compte E2EE v4, session déverrouillée : la clé n'est qu'un objet témoin, rien n'est déchiffré.
    (user.value as any).pinSalt = `${V4_SALT_PREFIX}capture`;
    privateKey.value = {} as CryptoKey;
    setCaptureDevices([
      device('d-firefox', 'Firefox — portable bureau', 'web', 120 * DAY, 2 * MIN, { isThisDevice: true }),
      device('d-desktop', 'Synco pour Windows — poste chantier', 'desktop', 60 * DAY, 3 * HOUR),
      device('d-android', 'Téléphone pro', 'android', 30 * DAY, 20 * MIN),
      device('d-old', 'Ancienne tablette', 'android', 400 * DAY, 200 * DAY, { certified: false }),
    ] as any, 'web-pin');
  },
  async prepare() {
    await waitFor(() => document.querySelector('.device-row'));
    await sleep(700);
  },
  annotations: [
    { n: 1, target: () => buttonWith('Verrouiller'), pad: 4, corner: 'tl' },
    { n: 2, target: () => buttonWith('Ajouter un appareil'), pad: 4, corner: 'tl' },
    { n: 3, target: () => document.querySelector<HTMLElement>('.device-row'), pad: -2, corner: 'tl' },
    { n: 4, target: () => [...document.querySelectorAll<HTMLElement>('.pill')].find((p) => p.textContent?.trim() === 'Non certifié') ?? null, pad: 4, corner: 'tr' },
    { n: 5, target: () => [...document.querySelectorAll<HTMLElement>('.device-row')].find((r) => r.textContent?.includes('Téléphone pro'))?.querySelector<HTMLElement>('.quiet-btn') ?? null, pad: 4, corner: 'tr' },
  ],
};

export default scene;
