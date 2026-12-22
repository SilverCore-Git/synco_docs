// Rôles & Permissions : chapitre 10-administration/roles-et-permissions.md.
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const scene: Scene = {
  id: 'roles',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsRoles', path: '/:orgId/settings/roles', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/RolesSettings.vue'),
  },
  setup: setupAdminOrg,
  extraRoutes: settingsRoutes,
  viewport: { width: 1280, height: 900 },
  api: adminApi,
  async prepare() {
    // Ouvre le rôle « Chef de chantier », onglet « Dans les spaces ».
    const role = [...document.querySelectorAll<HTMLElement>('#capture-view *')]
      .find((el) => el.children.length === 0 && el.textContent?.trim() === 'Chef de chantier');
    role?.click();
    await new Promise((r) => setTimeout(r, 500));
    [...document.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent?.trim() === 'Dans les espaces')?.click();
    await new Promise((r) => setTimeout(r, 500));
  },
  annotations: [
    { n: 1, target: '[data-setting="roles-list"]', pad: 4, corner: 'tl' },
    { n: 2, target: '[data-setting="roles-identity"]', pad: 4, corner: 'tl' },
    { n: 3, target: '[aria-label="Niveau des permissions"]', pad: 4, corner: 'tl' },
    { n: 4, target: () => document.querySelector<HTMLElement>('[data-setting="roles-permissions"] [role="radiogroup"], [data-setting="roles-permissions"] .tri')?.closest('li, div') as HTMLElement | null, pad: 4, corner: 'tr' },
  ],
};

export default scene;
