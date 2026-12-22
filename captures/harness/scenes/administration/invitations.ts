// Paramètres › Invitations : chapitre 10-administration/invitations.md.
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { adminApi, settingsRoutes, setupAdminOrg } from './_data';

const scene: Scene = {
  id: 'invitations',
  dir: '10-administration',
  route: {
    name: 'OrgSettingsInvitations', path: '/:orgId/settings/invitations', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/settings/views/InvitationsSettings.vue'),
  },
  setup: setupAdminOrg,
  extraRoutes: settingsRoutes,
  viewport: { width: 1180, height: 1020 },
  api: adminApi,
  annotations: [
    { n: 1, target: () => document.querySelector<HTMLElement>('[data-setting="members-email-invites"] textarea, [data-setting="members-email-invites"] input')?.closest('div')?.parentElement ?? null, pad: 4, corner: 'tl' },
    { n: 2, target: () => {
      // La liste des invitations en attente : le plus petit bloc qui contient les deux adresses.
      const find = (t: string) => [...document.querySelectorAll<HTMLElement>('*')].find((e) => e.children.length === 0 && e.textContent?.trim() === t);
      let el = find('nina.perret@exemple.fr')?.parentElement ?? null;
      const other = find('yanis.roussel@exemple.fr');
      while (el && other && !el.contains(other)) el = el.parentElement;
      return el;
    }, pad: 2, corner: 'tl' },
    { n: 3, target: '[data-setting="members-invite-links"]', pad: 4, corner: 'tl' },
  ],
};

export default scene;
