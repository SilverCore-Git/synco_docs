// Le panneau d'une tâche ouvert dans le dock, par-dessus le tableau du space Chantiers :
// chapitre 05-taches/detail-d-une-tache.md.
import type { Scene } from '../../scene';
import { ORG_ID, ago, DAY } from '../../fixtures';
import { myTasks, tagList } from './_data';

const planning = myTasks.find((t) => t.title === 'Planning des poses de janvier')!;
const spaceTasks = myTasks.filter((t) => t.spaceId === 's-chantiers');

// GET /tasks/:id relit la tâche complète : pièces jointes et fichiers liés.
const full = {
  ...planning,
  description: 'Répartir les **12 poses** de janvier entre les deux équipes.',
  attachments: [
    { id: 'f-planning', originalName: 'planning-janvier.pdf', mimeType: 'application/pdf', size: 184_320, createdAt: ago(2 * DAY) },
  ],
  linkedFiles: [
    { id: 'l-1', fileId: 'f-dispo', createdAt: ago(DAY), file: { id: 'f-dispo', originalName: 'disponibilites-equipes.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', size: 52_000 } },
  ],
};

const actionsButton = () => document.querySelector<HTMLElement>('[aria-label="Plus d\'actions"]');
const rowsBlock = () => {
  const dock = document.querySelector('.task-dock');
  if (!dock) return null;
  const label = [...dock.querySelectorAll<HTMLElement>('span')].find((s) => s.textContent?.trim() === 'Créée par');
  const first = [...dock.querySelectorAll<HTMLElement>('button, span')].find((s) => s.textContent?.trim() === 'Échéance');
  if (!label || !first) return null;
  let el: HTMLElement | null = first;
  while (el && !el.contains(label)) el = el.parentElement;
  return el;
};

const scene: Scene = {
  id: 'detail-d-une-tache',
  dir: '05-taches',
  route: {
    name: 'TasksSpace', path: '/:orgId/:spaceId/tasks', params: { orgId: ORG_ID, spaceId: 's-chantiers' },
    component: () => import('@/views/OrgSpace/views/TasksSpace.vue'),
  },
  extras: [() => import('@/views/OrgSpace/components/TaskPanel/TaskPanelDock.vue')],
  viewport: { width: 1280, height: 1000 },
  api: [
    [`/api/tasks/[^/]+/tasks/${planning.id}`, full],
    ['/api/tasks/[^/]+/spaces/[^/]+/lists', { lists: [], unlistedTasks: spaceTasks }],
    ['/api/tasks/[^/]+/spaces/[^/]+/archived', { archivedTasks: [] }],
    ['/api/tasks/[^/]+/task-order', {}],
    ['/api/tasks/[^/]+/tags', tagList],
  ],
  async prepare() {
    const { useTaskPanels } = await import('@/composables/useTaskPanels');
    useTaskPanels().openTask(full as any);
    await new Promise((r) => setTimeout(r, 1200));
  },
  annotations: [
    { n: 1, target: { text: 'Planning des poses de janvier', within: '.task-dock', tag: 'h2' }, corner: 'tl' },
    { n: 2, target: '.task-dock [aria-label="Statut"]', corner: 'tl' },
    { n: 3, target: rowsBlock, pad: 4, corner: 'tl' },
    { n: 4, target: () => [...document.querySelectorAll<HTMLElement>('.task-dock section')].find((s) => s.querySelector('h3')?.textContent?.includes('Fichiers')) ?? null, pad: 4, corner: 'tl' },
    // Les sous-tâches sont sous la ligne de flottaison du panneau (hauteur plafonnée) : pas de repère.
    { n: 5, target: actionsButton, corner: 'bl' },
  ],
};

export default scene;
