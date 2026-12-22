// Données fictives d'administration d'« Ondine Énergie » : rôles, rôles des membres, invitations.
import { ref } from 'vue';
import { openedOrg } from '@/assets/var';
import { usePermissions } from '@/composables/usePermissions';
import { PERMISSION_KEYS } from '@/config/permissions.config';
import { SETTINGS_NODES } from '@/views/OrgSpace/views/settings/settings';
import { ORG_ID, ago, inFuture, DAY, HOUR } from '../../fixtures';

type Value = 'ALLOW' | 'INHERIT';
const perms = (allowed: readonly string[] | 'all') => PERMISSION_KEYS.map((permission, i) => ({
  id: `p-${permission}-${i}`, permission,
  value: (allowed === 'all' || allowed.includes(permission) ? 'ALLOW' : 'INHERIT') as Value,
}));

const MEMBER = ['THREAD_CREATE', 'THREAD_CREATE_PRIVATE', 'VIEW', 'READ', 'WRITE', 'SHARE', 'UPLOAD', 'TASK_CREATE'];

export const roles = [
  { id: 'r-owner', name: 'OWNER', color: '#f59e0b', icon: null, isSystem: true, position: 1000, orgId: ORG_ID, memberCount: 1, permissions: perms('all') },
  { id: 'r-admin', name: 'ADMIN', color: '#ef4444', icon: null, isSystem: true, position: 100, orgId: ORG_ID, memberCount: 2, permissions: perms('all') },
  {
    id: 'r-chef', name: 'Chef de chantier', color: '#3b82f6', icon: null, isSystem: false, position: 50, orgId: ORG_ID, memberCount: 14,
    permissions: perms([...MEMBER, 'SPACE_STATS', 'THREAD_MANAGE', 'CATEGORY_MANAGE', 'MESSAGE_PIN', 'FILE_ORGANIZE', 'TASK_UPDATE_LOWER', 'TASK_STATUS_ALL', 'TASK_SUBTASK_ALL', 'VOICE_MUTE_OTHERS']),
  },
  {
    id: 'r-be', name: 'Bureau d\'études', color: '#8b5cf6', icon: null, isSystem: false, position: 40, orgId: ORG_ID, memberCount: 9,
    permissions: perms([...MEMBER, 'FILE_ORGANIZE']),
  },
  { id: 'r-member', name: 'MEMBER', color: '#6b7280', icon: null, isSystem: true, position: 10, orgId: ORG_ID, memberCount: 1203, permissions: perms(MEMBER) },
  { id: 'r-guest', name: 'GUEST', color: '#94a3b8', icon: null, isSystem: true, position: 0, orgId: ORG_ID, memberCount: 11, permissions: perms(['VIEW', 'READ']) },
];

const ROLE_OF: Record<string, string[]> = {
  'u-karim': ['r-owner'],
  'u-camille': ['r-admin'],
  'u-sophie': ['r-admin'],
  'u-hugo': ['r-chef'],
  'u-julien': ['r-chef'],
  'u-ines': ['r-be'],
  'u-thomas': ['r-member'],
  'u-lea': ['r-member'],
};

/** Rôles des membres, capacité et invitations en attente, sur l'organisation déjà ouverte. */
export function setupAdminOrg() {
  // Le cadre des paramètres charge d'habitude les permissions de l'organisation : sans lui, can() reste faux.
  const { fetchPermissions, fetchRoles } = usePermissions(ref(ORG_ID));
  void fetchPermissions();
  void fetchRoles();
  const org = openedOrg.value as any;
  org.maxUsers = 10000;
  org.createdAt = '2025-03-03T09:00:00.000Z';
  // Quelques salons par space, pour les compteurs du profil.
  org.spaces = org.spaces.map((sp: any, i: number) => ({
    ...sp, threads: Array.from({ length: 3 + i * 2 }, (_, k) => ({ id: `${sp.id}-t${k}`, name: `salon-${k}` })),
  }));
  org.config = { memberLimit: 1000 };
  org.stats = { ...org.stats, memberCount: 1240, pendingInviteCount: 2 };
  org.members = org.members.map((m: any, i: number) => ({
    ...m,
    createdAt: ago((200 - i * 17) * DAY),
    memberRoles: (ROLE_OF[m.userId] ?? []).map((roleId) => ({ roleId, role: roles.find((r) => r.id === roleId) })),
  }));
}

function openedOrgSpaces() {
  return [
    { id: 's-chantiers', name: 'Chantiers' }, { id: 's-commercial', name: 'Commercial' },
    { id: 's-etudes', name: 'Bureau d\'études' }, { id: 's-marketing', name: 'Marketing' },
  ];
}

/** Toutes les permissions : la personne connectée administre l'organisation. */
export const allPermissions = Object.fromEntries(PERMISSION_KEYS.map((k) => [k, true]));

export const invites = [
  { id: 'inv-1', code: 'K7QD2M', email: null, maxUses: 20, uses: 6, expiresAt: inFuture(18 * HOUR), createdAt: ago(6 * HOUR) },
  { id: 'inv-2', code: 'P3XA9L', email: null, maxUses: null, uses: 2, expiresAt: inFuture(3 * HOUR), createdAt: ago(21 * HOUR) },
  { id: 'inv-3', code: 'M8TR4C', email: 'nina.perret@exemple.fr', maxUses: 1, uses: 0, expiresAt: inFuture(6 * DAY), createdAt: ago(DAY) },
  { id: 'inv-4', code: 'Z2HV7N', email: 'yanis.roussel@exemple.fr', maxUses: 1, uses: 0, expiresAt: inFuture(2 * DAY), createdAt: ago(5 * DAY) },
];

/** Toutes les pages de paramètres : les liens d'une page vers une autre doivent se résoudre. */
export const settingsRoutes: string[] = [...(SETTINGS_NODES as Array<{ route: string }>).map((n) => n.route), 'OrgSettings'];

/** Routes communes aux pages d'administration. */
export const adminApi: Array<[string, unknown]> = [
  ['/api/orgs/[^/]+/stats/scopes', { org: true, spaces: (openedOrgSpaces()) }],
  ['/api/orgs/[^/]+/my-permissions', { permissions: allPermissions }],
  ['/api/orgs/[^/]+/roles', roles],
  ['/api/orgs/users/inviteLink/[^/]+', invites],
];
