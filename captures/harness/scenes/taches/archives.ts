// Les tâches archivées du space Chantiers : chapitre 05-taches/archives.md.
import type { Scene } from '../../scene';
import { ORG_ID, ago, DAY, HOUR } from '../../fixtures';
import { task, tagList } from './_data';

const archived = [
  task({ title: 'Inventaire du dépôt de Bréval', status: 'DONE', spaceId: 's-chantiers', assignees: ['u-camille'], tags: ['t-admin'], archivedAt: ago(3 * HOUR) }),
  task({ title: 'Plan de prévention — chantier Mérignac', status: 'DONE', spaceId: 's-chantiers', assignees: ['u-hugo', 'u-camille'], tags: ['t-securite'], archivedAt: ago(DAY) }),
  task({ title: 'Raccordement Enedis — maison Garnier', status: 'DONE', spaceId: 's-chantiers', assignees: ['u-julien'], tags: ['t-client'], archivedAt: ago(2 * DAY) }),
  task({ title: 'Commander les fixations K2', status: 'TODO', spaceId: 's-chantiers', assignees: ['u-hugo'], archivedAt: ago(4 * DAY) }),
  task({ title: 'Former les nouveaux poseurs au harnais', status: 'DONE', spaceId: 's-chantiers', assignees: ['u-hugo', 'u-julien'], tags: ['t-securite'], archivedAt: ago(6 * DAY) }),
  task({ title: 'Réceptionner la nacelle', status: 'DONE', spaceId: 's-chantiers', assignees: [], archivedAt: ago(9 * DAY) }),
];

/** Barre d'outils : le plus petit bloc qui contient la recherche et le filtre Tags. */
const toolbar = (): HTMLElement | null => {
  const search = document.querySelector('main input[type="text"], main input:not([type])');
  const tags = [...document.querySelectorAll<HTMLElement>('main button')].find((b) => b.textContent?.trim().startsWith('Tags'));
  let el = search?.parentElement ?? null;
  while (el && tags && !el.contains(tags)) el = el.parentElement;
  return el;
};
/** La carte d'une tâche : l'ancêtre arrondi et bordé de son titre. */
const cardOf = (title: string): HTMLElement | null => {
  const p = [...document.querySelectorAll<HTMLElement>('main p')].find((x) => x.textContent?.includes(title));
  return p?.closest<HTMLElement>('[class*="rounded-xl"], [class*="rounded-2xl"]') ?? null;
};

const scene: Scene = {
  id: 'archives',
  dir: '05-taches',
  route: {
    name: 'TasksSpaceArchived', path: '/:orgId/:spaceId/tasks/archived', params: { orgId: ORG_ID, spaceId: 's-chantiers' },
    component: () => import('@/views/OrgSpace/views/TasksArchive.vue'),
  },
  viewport: { width: 1280, height: 760 },
  api: [
    ['/api/tasks/[^/]+/spaces/[^/]+/archived', { archivedTasks: archived }],
    ['/api/tasks/[^/]+/tags', tagList],
  ],
  annotations: [
    { n: 1, target: 'aside', pad: 2, corner: 'tl' },
    { n: 2, target: toolbar, pad: 4, corner: 'tl' },
    { n: 3, target: () => cardOf('Inventaire du dépôt de Bréval'), pad: 4, corner: 'tr' },
  ],
};

export default scene;
