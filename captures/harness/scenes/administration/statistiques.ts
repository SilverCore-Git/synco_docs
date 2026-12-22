// Paramètres › Statistiques › Vue d'ensemble : chapitre 10-administration/statistiques.md.
import type { Scene } from '../../scene';
import { ORG_ID, DAY } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const now = Date.now();
const buckets = Array.from({ length: 30 }, (_, i) => new Date(now - (29 - i) * DAY).toISOString().slice(0, 10));
const period = { from: new Date(now - 30 * DAY).toISOString(), to: new Date(now).toISOString(), timezone: 'Europe/Paris', granularity: 'day', buckets };
// Semaine de travail : moins d'actifs le week-end.
const active = buckets.map((b, i) => { const d = new Date(b).getDay(); return d === 0 || d === 6 ? 140 + (i % 3) * 9 : 760 + ((i * 37) % 120); });
const spacesMeta = [
  { id: 's-chantiers', name: 'Chantiers' }, { id: 's-commercial', name: 'Commercial' },
  { id: 's-etudes', name: 'Bureau d\'études' }, { id: 's-marketing', name: 'Marketing' },
];
const GB = 1024 ** 3;

const scene: Scene = {
  id: 'statistiques',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsStats', path: '/:orgId/settings/stats', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/stats/StatsOverview.vue'),
  },
  setup: setupAdminOrg,
  extraRoutes: settingsRoutes,
  viewport: { width: 1280, height: 1000 },
  api: [
    ...adminApi,
    ['/api/orgs/[^/]+/stats/overview', {
      scope: 'org', period, activeMembers: 1032, previousActiveMembers: 981, memberCount: 1240,
      series: buckets.map((bucket, i) => ({ bucket, active: active[i] })),
      spaces: [{ spaceId: 's-chantiers', actions: 18_420 }, { spaceId: 's-etudes', actions: 9_310 }, { spaceId: 's-commercial', actions: 6_870 }, { spaceId: 's-marketing', actions: 2_140 }],
      spacesMeta, truncated: false,
    }],
    ['/api/orgs/[^/]+/stats/messages', { kpis: { messages: 48_210, previous: 45_300, authors: 1_012 }, channels: [{ name: 'point-chantiers', messages: 9_640 }] }],
    ['/api/orgs/[^/]+/stats/tasks', { kpis: { completed: 1_284, created: 1_402, overdue: 37, todo: 96, inProgress: 32, previous: { completed: 1_190 } } }],
    ['/api/orgs/[^/]+/stats/files', { kpis: { added: 3_920, addedBytes: 61 * GB, bytes: 384 * GB, files: 18_420, previous: { added: 3_410 } }, quota: { orgUsed: 384 * GB, orgMax: 500 * GB } }],
    ['/api/orgs/[^/]+/stats/agenda', { kpis: { events: 612, previous: 580, meetingHours: 1_845.5, invitations: 4_210, pending: 380 } }],
    ['/api/orgs/[^/]+/stats/ai', { kpis: { requests: 5_312, users: 286, conversations: 1_940 }, plans: { total: 820, done: 694 }, usageMonths: ['2026-11', '2026-12'] }],
    ['/api/orgs/[^/]+/stats/whiteboards', { kpis: { boards: 214, updated: 58, authors: 41 } }],
  ],
  annotations: [
    { n: 1, target: '[aria-label="Période"]', pad: 4, corner: 'tl' },
    { n: 2, target: '[aria-label="Portée"]', pad: 4, corner: 'tl' },
    { n: 3, target: () => [...document.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent?.trim().startsWith('Exporter')) ?? null, pad: 4, corner: 'tr' },
  ],
};

export default scene;
