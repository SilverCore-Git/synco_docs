// Le formulaire de création ouvert dans le dock, par-dessus Mes Tâches : chapitre 05-taches/creer-une-tache.md.
import type { Scene } from '../../scene';
import { ORG_ID, inFuture, DAY } from '../../fixtures';
import { myTasks, archivedTasks, tagList } from './_data';

/** Le plus petit ancêtre commun de deux éléments. */
const commonAncestor = (a: Element | null, b: Element | null): HTMLElement | null => {
  if (!a || !b) return null;
  let el: Element | null = a;
  while (el && !el.contains(b)) el = el.parentElement;
  return el as HTMLElement | null;
};
const buttonWith = (text: string) =>
  [...document.querySelectorAll<HTMLElement>('form button')].find((b) => b.textContent?.includes(text)) ?? null;

const scene: Scene = {
  id: 'creer-une-tache',
  dir: '05-taches',
  route: {
    name: 'TasksGlobal', path: '/:orgId/tasks', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/TasksGlobal.vue'),
  },
  extras: [() => import('@/views/OrgSpace/components/TaskPanel/TaskPanelDock.vue')],
  viewport: { width: 1280, height: 900 },
  api: [
    ['/api/tasks/[^/]+/lists/me', { lists: [], unlistedTasks: myTasks }],
    ['/api/tasks/[^/]+/archived/me', { archivedTasks }],
    ['/api/tasks/[^/]+/task-order', {}],
    ['/api/tasks/[^/]+/tags', tagList],
  ],
  async prepare() {
    const { useTaskPanels } = await import('@/composables/useTaskPanels');
    const { openDraft, panels } = useTaskPanels();
    openDraft();
    const draft = panels.value.at(-1)!.draft!;
    const due = new Date(inFuture(6 * DAY));
    Object.assign(draft.form, {
      title: 'Commander les panneaux — Bréval',
      spaceId: 's-chantiers',
      dueDate: `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, '0')}-${String(due.getDate()).padStart(2, '0')}`,
      dueTime: '17:00',
      assigneeIds: ['u-camille', 'u-hugo'],
      tagIds: ['t-client'],
      description: '24 panneaux de 425 Wc, livraison sur site avant la pose.',
    });
    await new Promise((r) => setTimeout(r, 900));
  },
  annotations: [
    { n: 1, target: 'form input[placeholder="Qu\'y a-t-il à faire ?"]', corner: 'tl' },
    { n: 2, target: 'form [aria-label="Statut"]', corner: 'tl' },
    { n: 3, target: () => commonAncestor(buttonWith('Échéance'), buttonWith('Tags')), pad: 4, corner: 'tl' },
    { n: 4, target: 'form textarea', corner: 'tl' },
    { n: 5, target: () => buttonWith('Créer la tâche'), corner: 'tl' },
  ],
};

export default scene;
