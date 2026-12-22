// Paramètres › Configuration : chapitre 10-administration/configuration.md. Parcours Général fait, Tâches en cours.
import { openedOrg } from '@/assets/var';
import type { Scene } from '../../scene';
import { ORG_ID, ago, DAY } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const scene: Scene = {
  id: 'configuration',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsSetup', path: '/:orgId/settings/setup', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/SetupSettings.vue'),
  },
  setup() {
    setupAdminOrg();
    const org = openedOrg.value as any;
    org.activeModules = {
      ...org.activeModules,
      setup: {
        general: { state: 'done', at: ago(12 * DAY), by: 'u-camille' },
        todo: { state: 'progress', step: 2, at: ago(DAY), by: 'u-camille' },
      },
    };
  },
  extraRoutes: settingsRoutes,
  viewport: { width: 1180, height: 640 },
  api: adminApi,
  annotations: [
    { n: 1, target: () => [...document.querySelectorAll<HTMLElement>('[data-setting="setup-parcours"] p')].find((p) => p.textContent?.trim().startsWith('Fichiers'))?.parentElement ?? null, pad: 4, corner: 'tl' },
    { n: 2, target: () => [...document.querySelectorAll<HTMLElement>('[data-setting="setup-parcours"] span')].find((s) => s.textContent?.includes('Fait le')) ?? null, pad: 4, corner: 'tl' },
    { n: 3, target: () => [...document.querySelectorAll<HTMLElement>('[data-setting="setup-parcours"] button')].find((b) => b.textContent?.trim() === 'Commencer') ?? null, pad: 4, corner: 'tr' },
  ],
};

export default scene;
