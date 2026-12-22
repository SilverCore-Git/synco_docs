// Paramètres › Stockage : chapitre 10-administration/stockage.md.
import { openedOrg } from '@/assets/var';
import type { Scene } from '../../scene';
import { ORG_ID, ago, DAY, HOUR } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const GB = 1024 ** 3;
const file = (id: string, originalName: string, mimeType: string, size: number, workspaceId: string | null, created: string, place: 'file' | 'message' | 'dm' = 'file') =>
  ({ id, originalName, mimeType, size, ownerId: 'u-hugo', orgId: ORG_ID, workspaceId: workspaceId ?? undefined, createdAt: created, updatedAt: created, place });

const files = [
  file('f1', 'Visite de chantier Bréval.mp4', 'video/mp4', 3.8 * GB, 's-chantiers', ago(2 * DAY)),
  file('f2', 'Relevés drone toiture école.zip', 'application/zip', 2.1 * GB, 's-etudes', ago(9 * DAY)),
  file('f3', 'Catalogue 2027.pdf', 'application/pdf', 0.42 * GB, 's-marketing', ago(3 * HOUR)),
  file('f4', 'Photos réception Mérignac.zip', 'application/zip', 0.31 * GB, 's-chantiers', ago(14 * DAY), 'message'),
  file('f5', 'Contrat cadre fournisseur.pdf', 'application/pdf', 0.02 * GB, null, ago(DAY), 'dm'),
];

const scene: Scene = {
  id: 'stockage',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsStorage', path: '/:orgId/settings/storage', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/StorageSettings.vue'),
  },
  setup() {
    setupAdminOrg();
    const org = openedOrg.value as any;
    org.maxStorage = 500 * GB;
    org.stats = { ...org.stats, totalStorageUsed: 384 * GB };
    const used: Record<string, number> = { 's-chantiers': 212 * GB, 's-etudes': 96 * GB, 's-commercial': 41 * GB, 's-marketing': 35 * GB };
    org.spaces = org.spaces.map((s: any) => ({ ...s, stats: { storageUsed: used[s.id] ?? 0 } }));
  },
  extraRoutes: settingsRoutes,
  viewport: { width: 1180, height: 980 },
  api: [
    ...adminApi,
    ['/api/orgs/[^/]+/files', { items: files, next: null, total: files.length }],
  ],
  annotations: [
    { n: 1, target: '[data-setting="storage-usage"]', pad: 4, corner: 'tl' },
    { n: 2, target: '[data-setting="storage-spaces"]', pad: 4, corner: 'tl' },
    { n: 3, target: '[data-setting="storage-files"]', pad: 4, corner: 'tl' },
  ],
};

export default scene;
