// Paramètres › Webhooks : chapitre 10-administration/webhooks.md.
import { openedOrg } from '@/assets/var';
import type { Scene } from '../../scene';
import { ORG_ID, ago, DAY, HOUR, users } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const CHANNELS: Record<string, string[]> = {
  's-chantiers': ['point-chantiers', 'alertes-chantier'], 's-commercial': ['devis', 'ventes'],
  's-etudes': ['calculs', 'revues'], 's-marketing': ['site-web'],
};
const wh = ({ by, channel, ...p }: Record<string, unknown> & { id: string; name: string; spaceId: string; channel: string; by: string }) => ({
  creatorId: by, description: '', avatarUrl: undefined, defaultThreadId: `${p.spaceId}-${channel}`, targetChannelId: `${p.spaceId}-${channel}`,
  token: '', secret: '', requireSignature: false, e2eeEnabled: false, permissions: ['send_messages', 'send_embeds'],
  isActive: true, isRateLimited: false, usageCount: 0, errorCount: 0, url: '', urlPreview: '…/api/webhooks/••••',
  createdAt: ago(40 * DAY), updatedAt: ago(DAY), creator: { id: by, name: users[by]!.name, avatarUrl: null },
  refusals: null, space: { id: p.spaceId, name: '' }, ...p,
});

const webhooks = [
  wh({ id: 'w1', name: 'Alertes Grafana', spaceId: 's-chantiers', channel: 'alertes-chantier', by: 'u-camille', usageCount: 1_284, lastUsedAt: ago(20 * 60 * 1000) }),
  wh({ id: 'w2', name: 'Déploiements', spaceId: 's-etudes', channel: 'revues', by: 'u-ines', requireSignature: true, usageCount: 312, lastUsedAt: ago(5 * HOUR),
    refusals: { count: 14, lastAt: ago(2 * HOUR), lastReason: 'signature_missing' } }),
  wh({ id: 'w3', name: 'Formulaire du site', spaceId: 's-marketing', channel: 'site-web', by: 'u-lea', usageCount: 87, lastUsedAt: ago(2 * DAY) }),
  wh({ id: 'w4', name: 'Relevés météo', spaceId: 's-chantiers', channel: 'point-chantiers', by: 'u-hugo', isActive: false, usageCount: 40, lastUsedAt: ago(12 * DAY) }),
];

const scene: Scene = {
  id: 'webhooks',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsWebhooks', path: '/:orgId/settings/webhooks', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/WebhooksSettings.vue'),
  },
  setup() {
    setupAdminOrg();
    const org = openedOrg.value as any;
    org.spaces = org.spaces.map((s: any) => ({ ...s, threads: (CHANNELS[s.id] ?? []).map((name) => ({ id: `${s.id}-${name}`, name, type: 'text' })) }));
  },
  extraRoutes: settingsRoutes,
  viewport: { width: 1180, height: 720 },
  api: [
    ...adminApi,
    ['/api/orgs/[^/]+/webhooks', { success: true, webhooks, total: webhooks.length, refusalWindowDays: 7 }],
  ],
  annotations: [
    { n: 1, target: '[data-setting="webhooks-create"]', pad: 4, corner: 'tl' },
    { n: 2, target: () => [...document.querySelectorAll<HTMLElement>('#capture-view button')].find((b) => b.textContent?.trim() === 'Ouvrir')?.parentElement?.parentElement ?? null, pad: 4, corner: 'tl' },
    { n: 3, target: () => document.querySelector<HTMLElement>('[aria-label="Webhooks affichés"]')?.parentElement ?? null, pad: 4, corner: 'tl' },
    { n: 4, target: () => [...document.querySelectorAll<HTMLElement>('[data-setting="webhooks-list"] li, [data-setting="webhooks-list"] [role="row"]')][0] ?? null, pad: 2, corner: 'tl' },
  ],
};

export default scene;
