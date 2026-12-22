// L'écran d'une organisation, zone par zone : chapitre 01-prise-en-main/interface.md.
// OrgLayout embarque le chiffrement, le pair à pair et les appels : on recompose ses zones à l'identique
// (mêmes composants, mêmes classes), autour du tableau des tâches du space Chantiers.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ref } from 'vue';
import { openedOrg } from '@/assets/var';
import { usePermissions } from '@/composables/usePermissions';
import { PERMISSION_KEYS } from '@/config/permissions.config';
import { ORG_ID } from '../../fixtures';
import { myTasks, tagList } from '../taches/_data';
import { setupThreads, sleep, waitFor } from './_data';

const S = 's-chantiers';
// Rôles affichés dans la barre des membres (administration/_data.ts vise le commit de la refonte des paramètres).
const roles = [
  { id: 'r-owner', name: 'OWNER', position: 1000 }, { id: 'r-admin', name: 'ADMIN', position: 100 },
  { id: 'r-chef', name: 'Chef de chantier', position: 50 }, { id: 'r-member', name: 'MEMBER', position: 10 },
];
const ROLE: Record<string, string> = { 'u-karim': 'r-owner', 'u-camille': 'r-admin', 'u-sophie': 'r-admin', 'u-hugo': 'r-chef', 'u-julien': 'r-chef' };
const STATUS: Record<string, string> = { 'u-camille': 'online', 'u-hugo': 'online', 'u-julien': 'idle', 'u-karim': 'dnd', 'u-sophie': 'online', 'u-thomas': 'offline' };
const ROUTES = 'AgendaGlobal DeleteMyAccount OrgAI OrgChat OrgHome OrgSelection OrgSettings OrgSettingsAI OrgSettingsAIMembers OrgSettingsAIRuntime OrgSettingsAISecurity OrgSettingsGeneral OrgSettingsLinks OrgSettingsMembers OrgSettingsRoles OrgSettingsStats OrgSettingsStorage OrgSettingsWebhooks OrgThreadChat OrgThreadHome SharedWithMe SpaceFiles SpaceThreadView SpaceView SupportPanel TasksGlobal TasksGlobalArchived TasksSpaceArchived'.split(' ');

const layout = () => Promise.all([
  import('@/router'), // router.ts importe des vues en dur qui y remontent : le charger d'abord, comme l'app.
]).then(() => Promise.all([
  import('@/views/OrgSpace/components/layouts/SpaceBar.vue'),
  import('@/views/OrgSpace/components/layouts/ThreadsBar.vue'),
  import('@/views/OrgSpace/views/TasksSpace.vue'),
  import('@/views/OrgSpace/components/layouts/UsersBar.vue'),
  import('@/views/OrgSpace/components/layouts/UserCard.vue'),
])).then(([SpaceBar, ThreadsBar, TasksSpace, UsersBar, UserCard]) => ({
  default: defineComponent({
    render: () => h('div', { class: 'org-layout-page h-full w-full flex flex-row relative bg-(--bg) overflow-hidden' }, [
      h(SpaceBar.default, { class: 'h-full relative z-1' }),
      h(ThreadsBar.default, { class: 'h-full w-60 max-w-60 min-w-60' }),
      h('div', { class: 'overflow-hidden bg-(--bg3) relative flex-1 h-full min-w-0' }, [h(TasksSpace.default)]),
      h(UsersBar.default, { isLittleScreen: false, class: 'w-60 max-w-60 min-w-60 relative' }),
      h(UserCard.default, { isLittleScreen: false }),
    ]),
  }),
}));

/** Le contenu visible d'une zone (n-ième enfant du cadre) au-dessus de la carte utilisateur, qui la recouvre en bas. */
const card = () => [...document.querySelectorAll<HTMLElement>('.org-layout-page *')].find((e) => e.textContent?.trim().startsWith('Camille Roche') && e.querySelector('img') && e.getBoundingClientRect().bottom > innerHeight - 120 && e.getBoundingClientRect().width < 360) ?? null;
const contentAbove = (n: number): HTMLElement[] => {
  const zone = document.querySelector<HTMLElement>(`.org-layout-page > :nth-child(${n})`);
  const limit = card()?.getBoundingClientRect().top ?? innerHeight;
  return [...(zone?.querySelectorAll<HTMLElement>('*') ?? [])].filter((e) => {
    const r = e.getBoundingClientRect();
    return e.children.length === 0 && r.width > 0 && r.height > 0 && r.bottom < limit;
  });
};

const scene: Scene = {
  id: 'interface',
  dir: '01-prise-en-main',
  route: { name: 'TasksSpace', path: '/:orgId/:spaceId/tasks', params: { orgId: ORG_ID, spaceId: S }, component: layout },
  extraRoutes: ROUTES,
  viewport: { width: 1440, height: 860 },
  setup() {
    setupThreads();
    // Camille est administratrice : le cadre de l'app charge ses permissions (icône Paramètres de la Spacebar).
    const perms = usePermissions(ref(ORG_ID));
    void perms.fetchPermissions();
    void perms.fetchPermissions(S);
    const org = openedOrg.value as any;
    org.spaces = org.spaces.map((sp: any) => sp.id === S ? { ...sp, membersId: [...sp.membersId, 'u-sophie', 'u-thomas'] } : sp);
    org.members = org.members.map((m: any) => ({
      ...m, user: { ...m.user, data: { status: STATUS[m.userId] ?? 'offline' } },
      memberRoles: [{ roleId: ROLE[m.userId] ?? 'r-member', role: roles.find((r) => r.id === (ROLE[m.userId] ?? 'r-member')) }],
    }));
  },
  api: [
    ['/api/orgs/[^/]+/my-permissions', { permissions: Object.fromEntries(PERMISSION_KEYS.map((k) => [k, true])) }],
    ['/api/tasks/[^/]+/spaces/[^/]+/lists', { lists: [], unlistedTasks: myTasks.filter((t) => t.spaceId === S) }],
    ['/api/tasks/[^/]+/spaces/[^/]+/archived', { archivedTasks: [] }],
    ['/api/tasks/[^/]+/task-order', {}],
    ['/api/tasks/[^/]+/tags', tagList],
  ],
  async prepare() {
    // Le tableau des tâches masque la barre des membres par défaut : on la rouvre, comme le bouton « Membres ».
    const { useUsersBar } = await import('@/composables/useUsersBar');
    useUsersBar().showUsersBar.value = true;
    await waitFor(() => document.querySelector('[title="Masquer les membres"]'));
    await sleep(800);
  },
  annotations: [
    { n: 1, target: () => contentAbove(1), pad: 4, corner: 'tr' },
    { n: 2, target: () => contentAbove(2), pad: 6, corner: 'bl' },
    { n: 3, target: () => document.querySelector<HTMLElement>('.org-layout-page > :nth-child(3)'), pad: -8, corner: 'tl' },
    { n: 4, target: () => document.querySelector<HTMLElement>('.org-layout-page > :nth-child(4)'), pad: -4, corner: 'tl' },
    { n: 5, target: card, pad: 2, corner: 'tr' },
  ],
};

export default scene;
