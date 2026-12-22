// Paramètres › Modules : chapitre 10-administration/modules.md. L'Agenda est hors forfait ici, pour montrer « À ajouter ».
import { openedOrg } from '@/assets/var';
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const scene: Scene = {
  id: 'modules',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsModules', path: '/:orgId/settings/modules', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/ModulesSettings.vue'),
  },
  setup() {
    setupAdminOrg();
    const org = openedOrg.value as any;
    org.features = ['todo', 'files', 'ai', 'whiteboard'];
    org.activeModules = { todo: true, files: true, ai: true, whiteboard: false, agenda: false };
  },
  extraRoutes: settingsRoutes,
  viewport: { width: 1180, height: 640 },
  api: [
    ...adminApi,
    ['/api/orgs/[^/]+/stats/tasks', { kpis: { todo: 96, inProgress: 32 } }],
    ['/api/orgs/[^/]+/stats/files', { kpis: { files: 18_420, bytes: 412_000_000_000 } }],
    ['/api/orgs/[^/]+/stats/ai', { kpis: { requests: 5_312 }, usageMonths: ['2026-11', '2026-12'] }],
  ],
  annotations: [
    { n: 1, target: '[data-setting="general-modules"]', pad: 4, corner: 'tl' },
    { n: 2, target: '[aria-label="Actions pour Tâches"]', pad: 4, corner: 'tr' },
    { n: 3, target: '[data-setting="modules-add"]', pad: 4, corner: 'tl' },
  ],
};

export default scene;
