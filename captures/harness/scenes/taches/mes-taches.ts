// Le tableau Mes Tâches : chapitre 05-taches/tableaux-des-taches.md.
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { myTasks, archivedTasks, tagList } from './_data';

const scene: Scene = {
  id: 'mes-taches',
  dir: '05-taches',
  route: {
    name: 'TasksGlobal', path: '/:orgId/tasks', params: { orgId: ORG_ID },
    component: () => import('@/views/OrgSpace/views/TasksGlobal.vue'),
  },
  viewport: { width: 1280, height: 900 },
  api: [
    ['/api/tasks/[^/]+/lists/me', { lists: [], unlistedTasks: myTasks }],
    ['/api/tasks/[^/]+/archived/me', { archivedTasks }],
    // Ordre personnel : la tâche en retard en tête de « À faire ».
    ['/api/tasks/[^/]+/task-order', { 'task-1': 0, 'task-3': 1, 'task-4': 2, 'task-2': 3, 'task-5': 4 }],
    ['/api/tasks/[^/]+/tags', tagList],
  ],
  annotations: [
    { n: 1, target: { text: 'Nouvelle Tâche', tag: 'button' }, corner: 'bl' },
    { n: 2, target: { text: 'Tous mes espaces', tag: 'button' } },
    { n: 3, target: '#task-task-1', pad: 4, corner: 'tr' },
    { n: 4, target: { text: 'Pile · 2 tâches' }, corner: 'tr' },
    { n: 5, target: { text: 'Tâches archivées', tag: 'button' } },
  ],
};

export default scene;
