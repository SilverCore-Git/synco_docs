// Gestion des membres : chapitre 10-administration/membres-et-invitations.md.
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const scene: Scene = {
  id: 'membres',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsMembers', path: '/:orgId/settings/members', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/MembersSettings.vue'),
  },
  setup: setupAdminOrg,
  extraRoutes: settingsRoutes,
  viewport: { width: 1180, height: 900 },
  api: adminApi,
  annotations: [
    { n: 1, target: '[data-setting="members-capacity"]', pad: 4, corner: 'tl' },
    { n: 2, target: () => document.querySelector<HTMLElement>('[aria-label="Filtrer par rôle"]')?.parentElement ?? null, pad: 4, corner: 'tl' },
    { n: 3, target: () => [...document.querySelectorAll<HTMLElement>('[data-setting="members-list"] li, [data-setting="members-list"] [role="row"]')][1] ?? null, pad: 2, corner: 'tl' },
    { n: 4, target: () => document.querySelector<HTMLElement>('[aria-label^="Actions pour Hugo"]'), pad: 4, corner: 'tr' },
  ],
};

export default scene;
