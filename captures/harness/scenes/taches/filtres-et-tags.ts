// Le tableau du space Chantiers filtré sur un tag, liste des tags ouverte : chapitre 05-taches/tags-filtres-et-recherche.md.
import type { Scene } from '../../scene';
import { ORG_ID, ago, inFuture, DAY } from '../../fixtures';
import { task, tagList } from './_data';

const S = 's-chantiers';
const spaceTasks = [
  task({ title: 'Réserver la nacelle pour le 14', status: 'TODO', spaceId: S, assignees: ['u-camille'], tags: ['t-securite'], due: inFuture(4 * DAY) }),
  task({ title: 'Vérifier les harnais du dépôt', status: 'TODO', spaceId: S, assignees: ['u-hugo'], tags: ['t-securite', 't-admin'], due: inFuture(9 * DAY) }),
  task({ title: 'Commander les onduleurs du chantier Bréval', status: 'TODO', spaceId: S, assignees: ['u-julien'], tags: ['t-admin'] }),
  task({ title: 'Plan de prévention — chantier Mérignac', status: 'IN_PROGRESS', spaceId: S, assignees: ['u-hugo', 'u-camille'], tags: ['t-securite'], due: inFuture(2 * DAY), subtasks: [['Analyse des risques', 'DONE'], ['Signature du client', 'TODO']] }),
  task({ title: 'Planning des poses de janvier', status: 'IN_PROGRESS', spaceId: S, assignees: ['u-camille', 'u-hugo', 'u-julien'], tags: ['t-urgent'] }),
  task({ title: 'Balisage de la zone de levage — école Jean-Moulin', status: 'DONE', spaceId: S, assignees: ['u-karim'], tags: ['t-securite', 't-client'], created: ago(12 * DAY) }),
];

const inDropdown = (text: string, tag = 'button') => [...document.querySelectorAll<HTMLElement>(`.sdropdown ${tag}`)]
  .find((b) => b.textContent?.replace(/\s+/g, ' ').trim() === text) ?? null;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const scene: Scene = {
  id: 'filtres-et-tags',
  dir: '05-taches',
  route: {
    name: 'TasksSpace', path: '/:orgId/:spaceId/tasks', params: { orgId: ORG_ID, spaceId: S },
    component: () => import('@/views/OrgSpace/views/TasksSpace.vue'),
  },
  extraRoutes: ['TasksSpaceArchived'],
  viewport: { width: 1280, height: 760 },
  api: [
    ['/api/tasks/[^/]+/spaces/[^/]+/lists', { lists: [], unlistedTasks: spaceTasks }],
    ['/api/tasks/[^/]+/spaces/[^/]+/archived', { archivedTasks: [] }],
    ['/api/tasks/[^/]+/task-order', {}],
    ['/api/tasks/[^/]+/tags', tagList],
  ],
  async prepare() {
    const trigger = [...document.querySelectorAll<HTMLElement>('main button')].find((b) => b.textContent?.trim().startsWith('Tags'));
    trigger?.click();
    await sleep(700);
    inDropdown('Sécurité')?.click();
    await sleep(600);
  },
  annotations: [
    { n: 1, target: () => document.querySelector<HTMLElement>('main input[placeholder^="Rechercher une tâche"]')?.parentElement ?? null, pad: 4, corner: 'tl' },
    { n: 2, target: () => [...document.querySelectorAll<HTMLElement>('main button')].find((b) => b.textContent?.trim() === 'Toutes') ?? null, corner: 'bl' },
    { n: 3, target: () => document.querySelector<HTMLElement>('.sdropdown'), pad: 2, corner: 'bl' },
    { n: 4, target: () => document.querySelector<HTMLElement>('.sdropdown button[title="Renommer"]')?.parentElement ?? null, pad: 3, corner: 'tr' },
    { n: 5, target: () => [...document.querySelectorAll<HTMLElement>('main button')].find((b) => b.textContent?.trim() === 'Réinitialiser les filtres') ?? null, corner: 'br' },
  ],
};

export default scene;
