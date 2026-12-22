// Paramètres › Profil de l'organisation : chapitre 10-administration/profil.md.
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const scene: Scene = {
  id: 'profil',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsProfile', path: '/:orgId/settings/profile', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/GeneralSettings.vue'),
  },
  setup: setupAdminOrg,
  extraRoutes: settingsRoutes,
  viewport: { width: 1180, height: 980 },
  api: adminApi,
  annotations: [
    { n: 1, target: '[data-setting="general-logo"]', pad: 4, corner: 'tl' },
    { n: 2, target: '[data-setting="general-name"]', pad: 4, corner: 'tl' },
    { n: 3, target: () => [...document.querySelectorAll<HTMLElement>('h2, h3')].find((h) => h.textContent?.trim() === 'En chiffres')?.closest('section') ?? null, pad: 4, corner: 'tl' },
    { n: 4, target: '[data-setting="general-delete"]', pad: 4, corner: 'tl' },
  ],
};

export default scene;
