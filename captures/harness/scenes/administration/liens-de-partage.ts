// Paramètres › Liens de partage : chapitre 10-administration/liens-de-partage.md.
import type { Scene } from '../../scene';
import { ORG_ID, ago, inFuture, DAY, HOUR, users } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const person = (id: string) => ({ id, name: users[id]!.name, avatarUrl: null });
const link = (p: Partial<Record<string, unknown>> & { id: string; mode: 'USERS' | 'PASSWORD' | 'PUBLIC'; targetName: string; by: string }) => ({
  orgId: ORG_ID, createdById: p.by, fileId: `file-${p.id}`, folderId: null, workspaceId: 's-chantiers', keyVersion: 1,
  wrappedSecret: 'x', kdf: null, expiresAt: inFuture(6 * DAY), maxDownloads: null, downloadCount: 0, revokedAt: null,
  suspendedAt: null, lastAccessAt: ago(HOUR), createdAt: ago(DAY), createdBy: person(p.by), recipients: [], itemCount: 1,
  staleCount: 0, live: true, ...p,
});

const items = [
  link({ id: 'l1', mode: 'USERS', targetName: 'Planning janvier.pdf', by: 'u-camille', expiresAt: inFuture(2 * DAY), downloadCount: 3,
    recipients: [{ userId: 'x1', name: 'Élodie Marchand', avatarUrl: null }, { userId: 'x2', name: 'Paul Girard', avatarUrl: null }] }),
  link({ id: 'l2', mode: 'PASSWORD', targetName: 'Devis Les Tilleuls.xlsx', by: 'u-thomas', workspaceId: 's-commercial', expiresAt: inFuture(5 * DAY), downloadCount: 1, maxDownloads: 5 }),
  link({ id: 'l3', mode: 'PUBLIC', targetName: 'Catalogue 2027.pdf', by: 'u-lea', workspaceId: 's-marketing', expiresAt: inFuture(24 * DAY), downloadCount: 148 }),
  link({ id: 'l4', mode: 'USERS', targetName: 'Plans et études', by: 'u-ines', folderId: 'fold-1', fileId: null, workspaceId: 's-etudes', expiresAt: inFuture(40 * DAY), downloadCount: 12, itemCount: 5, staleCount: 1,
    recipients: [{ userId: 'x3', name: 'Bureau Véritas', avatarUrl: null }] }),
];
const suspended = [link({ id: 's1', mode: 'PASSWORD', targetName: 'Note de calcul.pdf', by: 'u-hugo', suspendedAt: ago(3 * HOUR), live: false })];

const scene: Scene = {
  id: 'liens-de-partage',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsLinks', path: '/:orgId/settings/links', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/LinksSettings.vue'),
  },
  setup: setupAdminOrg,
  extraRoutes: settingsRoutes,
  viewport: { width: 1180, height: 740 },
  api: [
    ...adminApi,
    ['/api/orgs/[^/]+/links/overview', { counts: { live: 4, users: 2, password: 1, public: 1, ended: 7 }, suspended }],
    ['/api/orgs/[^/]+/links', { items, next: null }],
  ],
  annotations: [
    { n: 1, target: () => [...document.querySelectorAll<HTMLElement>('#capture-view p')].find((p) => /donnen?t? accès/.test(p.textContent ?? ''))?.parentElement ?? null, pad: 4, corner: 'tl' },
    { n: 2, target: () => document.querySelector<HTMLElement>('[aria-label="Liens affichés"]')?.parentElement ?? null, pad: 4, corner: 'tl' },
    { n: 3, target: () => [...document.querySelectorAll<HTMLElement>('[data-setting="links-list"] li')][0] ?? null, pad: 2, corner: 'tl' },
  ],
};

export default scene;
