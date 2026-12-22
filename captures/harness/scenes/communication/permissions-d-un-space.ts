// La fenêtre de réglage du space Chantiers, onglet Permissions : chapitre 02-communication/espaces-et-categories.md.
import { defineComponent, h, ref } from 'vue';
import type { Scene } from '../../scene';
import { openedOrg } from '@/assets/var';
import { usePermissions } from '@/composables/usePermissions';
import { PERMISSION_KEYS } from '@/config/permissions.config';
import { ORG_ID, spaces } from '../../fixtures';
import { blankRoute, buttonWith, sleep, waitFor } from '../prise-en-main/_data';

const S = 's-chantiers';
const perms = (allowed: readonly string[] | 'all') => PERMISSION_KEYS.map((permission, i) => ({
  id: `p-${permission}-${i}`, permission, value: allowed === 'all' || allowed.includes(permission) ? 'ALLOW' : 'INHERIT',
}));
const MEMBER = ['THREAD_CREATE', 'THREAD_CREATE_PRIVATE', 'VIEW', 'READ', 'WRITE', 'SHARE', 'UPLOAD', 'TASK_CREATE'];
const roles = [
  { id: 'r-owner', name: 'OWNER', color: '#f59e0b', icon: null, isSystem: true, position: 1000, orgId: ORG_ID, memberCount: 1, permissions: perms('all') },
  { id: 'r-admin', name: 'ADMIN', color: '#ef4444', icon: null, isSystem: true, position: 100, orgId: ORG_ID, memberCount: 2, permissions: perms('all') },
  { id: 'r-chef', name: 'Chef de chantier', color: '#3b82f6', icon: null, isSystem: false, position: 50, orgId: ORG_ID, memberCount: 14,
    permissions: perms([...MEMBER, 'THREAD_MANAGE', 'CATEGORY_MANAGE', 'MESSAGE_PIN', 'FILE_ORGANIZE', 'VOICE_MUTE_OTHERS']) },
  { id: 'r-be', name: 'Bureau d\'études', color: '#8b5cf6', icon: null, isSystem: false, position: 40, orgId: ORG_ID, memberCount: 9, permissions: perms([...MEMBER, 'FILE_ORGANIZE']) },
  { id: 'r-member', name: 'MEMBER', color: '#6b7280', icon: null, isSystem: true, position: 10, orgId: ORG_ID, memberCount: 1203, permissions: perms(MEMBER) },
  { id: 'r-guest', name: 'GUEST', color: '#94a3b8', icon: null, isSystem: true, position: 0, orgId: ORG_ID, memberCount: 11, permissions: perms(['VIEW', 'READ']) },
];
// Dans ce space, les chefs de chantier voient les statistiques et ne peuvent pas supprimer tous les threads.
const overrides = [
  { id: 'o-1', roleId: 'r-chef', permission: 'SPACE_STATS', value: 'ALLOW' },
  { id: 'o-2', roleId: 'r-chef', permission: 'THREAD_DELETE', value: 'DENY' },
];

const space = spaces.find((s) => s.id === S)!;

const scene: Scene = {
  id: 'permissions-d-un-space',
  dir: '02-communication',
  route: blankRoute,
  extras: [() => import('@/components/windows/SpaceSettings.vue').then((m) => ({
    default: defineComponent({ render: () => h(m.default, { isOpen: true, space: openedOrg.value!.spaces!.find((s: any) => s.id === S) ?? space }) }),
  }))],
  viewport: { width: 1280, height: 860 },
  setup() {
    const org = openedOrg.value as any;
    // Camille, administratrice : son rôle fixe ce qu'elle peut régler (les rôles sous le sien).
    org.members = org.members.map((m: any) => m.userId === 'u-camille' ? { ...m, memberRoles: [{ roleId: 'r-admin', role: roles[1] }] } : m);
    const p = usePermissions(ref(ORG_ID));
    void p.fetchPermissions();
    void p.fetchPermissions(S);
  },
  api: [
    ['/api/orgs/[^/]+/my-permissions', { permissions: Object.fromEntries(PERMISSION_KEYS.map((k) => [k, true])) }],
    ['/api/orgs/[^/]+/roles', roles],
    ['/api/orgs/[^/]+/spaces/[^/]+/permissions', overrides],
  ],
  async prepare() {
    (await waitFor(() => buttonWith('Permissions')))?.click();
    const chef = await waitFor(() => [...document.querySelectorAll<HTMLElement>('div.cursor-pointer')].find((d) => d.textContent?.includes('Chef de chantier')));
    chef?.click();
    await sleep(800);
  },
  annotations: [
    { n: 1, target: () => [...document.querySelectorAll<HTMLElement>('button.tab')], pad: 4, corner: 'tr' },
    { n: 2, target: () => [...document.querySelectorAll<HTMLElement>('div.cursor-pointer')].filter((d) => d.querySelector('.rounded-full.shadow-inner')), pad: 4, corner: 'tr' },
    { n: 3, target: 'input[placeholder="Rechercher une permission..."]', corner: 'tl' },
    { n: 4, target: () => buttonWith('Tout hériter'), corner: 'tr' },
    { n: 5, target: () => {
      const row = [...document.querySelectorAll<HTMLElement>('span.font-bold')].find((e) => e.textContent?.trim() === 'Voir les statistiques');
      return row?.closest<HTMLElement>('.justify-between') ?? null;
    }, pad: 2, corner: 'tl' },
  ],
};

export default scene;
