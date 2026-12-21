// Tâches fictives communes aux scènes du module Tâches.
import { ORG_ID, users, spaces, tags, me, ago, inFuture, DAY, HOUR } from '../../fixtures';

type Status = 'TODO' | 'IN_PROGRESS' | 'DONE';
const space = (id: string | null) => (id ? { id, name: spaces.find((s) => s.id === id)!.name } : null);
const tag = (...ids: string[]) => tags.filter((t) => ids.includes(t.id));

let seq = 0;
export function task(p: {
  title: string; status: Status; spaceId?: string | null; assignees?: string[]; creator?: string;
  tags?: string[]; due?: string | null; created?: string; subtasks?: Array<[string, Status]>; files?: number;
  stackId?: string; description?: string; archivedAt?: string;
}) {
  const id = `task-${++seq}`;
  const creatorId = p.creator ?? me.id;
  const spaceId = p.spaceId ?? null;
  return {
    id, title: p.title, description: p.description ?? null, status: p.status,
    dueDate: p.due ?? null, archived: !!p.archivedAt, archivedAt: p.archivedAt ?? null,
    assignees: (p.assignees ?? [me.id]).map((u) => users[u]), creatorId, creator: users[creatorId],
    todoListId: null, spaceId, space: space(spaceId), organizationId: ORG_ID,
    parentTaskId: null, parentTask: null, stackId: p.stackId ?? null,
    subtasks: (p.subtasks ?? []).map(([title, status], i) => ({
      id: `${id}-sub-${i}`, title, status, assignees: [], creatorId, organizationId: ORG_ID, spaceId,
      parentTaskId: id, createdAt: ago(3 * DAY), updatedAt: ago(DAY),
    })),
    tags: tag(...(p.tags ?? [])), attachments: [], linkedFiles: [], _count: { attachments: p.files ?? 0 },
    createdAt: p.created ?? ago(6 * DAY), updatedAt: ago(DAY),
  };
}

export const myTasks = [
  task({ title: 'Relancer le devis de la résidence Les Tilleuls', status: 'TODO', spaceId: 's-commercial', assignees: ['u-camille', 'u-thomas'], tags: ['t-client', 't-urgent'], due: ago(2 * DAY), created: ago(9 * DAY) }),
  task({ title: 'Valider le plan de calepinage — toiture école Jean-Moulin', status: 'TODO', spaceId: 's-etudes', assignees: ['u-camille', 'u-ines'], due: inFuture(5 * DAY), created: ago(4 * DAY), subtasks: [['Vérifier les pentes', 'DONE'], ['Contrôler les ombrages', 'TODO'], ['Envoyer au client', 'TODO']] }),
  task({ title: 'Commander les onduleurs du chantier Bréval', status: 'TODO', spaceId: 's-chantiers', tags: ['t-admin'], stackId: '11111111-1111-4111-8111-111111111111', created: ago(3 * DAY) }),
  task({ title: 'Réserver la nacelle pour le 14', status: 'TODO', spaceId: 's-chantiers', tags: ['t-securite'], stackId: '11111111-1111-4111-8111-111111111111', created: ago(3 * DAY) }),
  task({ title: 'Renouveler mon habilitation électrique', status: 'TODO', spaceId: null, due: inFuture(20 * DAY), created: ago(10 * DAY) }),
  task({ title: 'Planning des poses de janvier', status: 'IN_PROGRESS', spaceId: 's-chantiers', assignees: ['u-camille', 'u-hugo', 'u-julien'], tags: ['t-urgent'], due: inFuture(18 * HOUR), created: ago(7 * DAY), files: 2, subtasks: [['Semaine 1', 'DONE'], ['Semaine 2', 'DONE'], ['Semaines 3 et 4', 'TODO']] }),
  task({ title: 'Mettre à jour la fiche produit « Toiture 9 kWc »', status: 'IN_PROGRESS', spaceId: 's-marketing', assignees: ['u-camille', 'u-lea'], tags: ['t-client'], due: inFuture(9 * DAY), created: ago(2 * DAY) }),
  task({ title: 'Plan de prévention — chantier Bréval', status: 'DONE', spaceId: 's-chantiers', assignees: ['u-camille', 'u-hugo'], tags: ['t-securite'], created: ago(12 * DAY), files: 1 }),
  task({ title: 'Préparer le point d\'équipe du lundi', status: 'DONE', spaceId: null, created: ago(5 * DAY) }),
];

export const archivedTasks = [
  task({ title: 'Inventaire du dépôt', status: 'DONE', spaceId: 's-chantiers', archivedAt: ago(8 * DAY) }),
];

export const tagList = tags;
