// Données fictives communes aux captures : l'entreprise « Ondine Énergie » des maquettes de synco_www.
// Aucune donnée réelle. Les dates sont relatives à l'instant de la capture, pour que « 3j restants » ou
// « En retard de 2j » restent identiques d'une capture à l'autre.

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
export const ago = (ms: number) => new Date(Date.now() - ms).toISOString();
export const inFuture = (ms: number) => new Date(Date.now() + ms).toISOString();
export { DAY, HOUR };

export const ORG_ID = 'org-ondine';

const PEOPLE: Array<[string, string]> = [
  ['u-camille', 'Camille Roche'],
  ['u-hugo', 'Hugo Lefèvre'],
  ['u-ines', 'Inès Benali'],
  ['u-karim', 'Karim Haddad'],
  ['u-thomas', 'Thomas Garnier'],
  ['u-lea', 'Léa Martin'],
  ['u-julien', 'Julien Moreau'],
  ['u-sophie', 'Sophie Dubois'],
];

export const users = Object.fromEntries(
  PEOPLE.map(([id, name]) => [id, { id, name, email: `${id}@exemple.invalid` }]),
) as Record<string, { id: string; name: string; email: string }>;

/** La personne connectée sur toutes les captures. */
export const me = users['u-camille']!;

export const spaces = [
  { id: 's-chantiers', name: 'Chantiers', logo: 'bi-cone-striped', members: ['u-camille', 'u-hugo', 'u-julien', 'u-karim'] },
  { id: 's-commercial', name: 'Commercial', logo: 'bi-graph-up-arrow', members: ['u-camille', 'u-thomas', 'u-karim'] },
  { id: 's-etudes', name: 'Bureau d\'études', logo: 'bi-rulers', members: ['u-camille', 'u-ines', 'u-hugo'] },
  { id: 's-marketing', name: 'Marketing', logo: 'bi-megaphone', members: ['u-lea', 'u-camille'] },
].map((s) => ({ id: s.id, orgId: ORG_ID, name: s.name, logo: s.logo, ownerId: 'u-karim', membersId: s.members, categories: [], threads: [] }));

export const members = PEOPLE.map(([id]) => ({
  id: `m-${id}`, organizationId: ORG_ID, userId: id, user: users[id], role: id === 'u-karim' ? 'admin' : 'member',
  createdAt: ago(200 * DAY), updatedAt: ago(200 * DAY),
}));

export const org = {
  id: ORG_ID, name: 'Ondine Énergie', logo: null, ownerId: 'u-karim',
  stats: { memberCount: 1240, onlineCount: 312 },
  features: ['todo', 'agenda', 'files', 'ai', 'whiteboard'],
  activeModules: { todo: true, agenda: true, files: true, ai: true, whiteboard: true },
  members, spaces,
};

export const tags = [
  { id: 't-urgent', name: 'Urgent', color: '#ef4444', creatorId: 'u-karim' },
  { id: 't-client', name: 'Client', color: '#3b82f6', creatorId: 'u-thomas' },
  { id: 't-securite', name: 'Sécurité', color: '#f59e0b', creatorId: 'u-hugo' },
  { id: 't-admin', name: 'Administratif', color: '#8b5cf6', creatorId: 'u-camille' },
];
