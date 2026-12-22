// L'accueil d'une organisation : chapitre 01-prise-en-main/accueil-organisation.md.
import type { Scene } from '../../scene';
import { ORG_ID, me, ago, inFuture, HOUR, DAY } from '../../fixtures';
import { fireSocket } from '../../mocks/useWSocket';
import { myTasks } from '../taches/_data';
import { openedOrg } from '@/assets/var';
import { setupThreads, sleep, waitFor } from './_data';

const MIN = 60 * 1000;
let seq = 0;
const notif = (type: string, title: string, body: string, at: number, data: Record<string, unknown>, metadata: Record<string, unknown> = {}) => ({
  id: `n-${++seq}`, userId: me.id, type, title, body, isRead: false, isSent: true, createdAt: ago(at), data: { orgId: ORG_ID, ...data }, metadata,
});
const notifications = [
  notif('MESSAGE', 'Nouveau message privé', 'Tu as vu le devis ?', 6 * MIN, { dmUserId: 'u-thomas', route: `/${ORG_ID}/chat/m-u-thomas` }, { senderName: 'Thomas Garnier' }),
  notif('MESSAGE', 'Nouveau message privé', 'Et pour la nacelle ?', 3 * MIN, { dmUserId: 'u-thomas', route: `/${ORG_ID}/chat/m-u-thomas` }, { senderName: 'Thomas Garnier' }),
  notif('MESSAGE', 'Nouveau message dans chantier-breval', 'Photos de la toiture', 14 * MIN, { threadId: 'th-breval', spaceId: 's-chantiers' }, { spaceName: 'Chantiers', senderName: 'Hugo Lefèvre' }),
  notif('MESSAGE', 'Nouveau message dans chantier-breval', 'Livraison confirmée', 9 * MIN, { threadId: 'th-breval', spaceId: 's-chantiers' }, { spaceName: 'Chantiers', senderName: 'Julien Moreau' }),
  notif('MISSED_CALL', 'Appel manqué', 'Appel manqué', 52 * MIN, { route: `/${ORG_ID}/chat/m-u-ines` }, { senderName: 'Inès Benali' }),
  notif('EVENT_INVITE', 'Invitation', 'Vous invite à « Visite de chantier — école Jean-Moulin »', 2 * HOUR, { route: `/${ORG_ID}/agenda` }, { senderName: 'Karim Haddad' }),
];

// Évènements : le prochain dans le salon vocal « Brief du matin », d'autres dans les heures et jours qui viennent.
const occ = (id: string, title: string, start: number, durMin: number, extra: Record<string, unknown> = {}) => ({
  occurrenceKey: `${id}-0`, eventId: id, title, description: null, location: null, thread: null,
  startAt: inFuture(start), endAt: inFuture(start + durMin * MIN), allDay: false, color: null, isRecurring: false,
  isException: false, creatorId: 'u-karim', externalConnectionId: null,
  attendees: ['u-camille', 'u-hugo', 'u-julien', 'u-karim'].map((userId) => ({ userId, status: 'ACCEPTED' })), ...extra,
});
const occurrences = [
  occ('ev-revue', 'Revue des devis de la semaine', 50 * MIN, 45, { thread: { id: 'th-point-co', accessible: true, name: 'Point commercial', type: 'vocal', spaceId: 's-commercial' } }),
  occ('ev-fournisseur', 'Appel fournisseur onduleurs', 3 * HOUR, 30, { location: 'Bureau Bordeaux' }),
  occ('ev-visite', 'Visite de chantier — école Jean-Moulin', DAY + 2 * HOUR, 120, { location: 'Mérignac' }),
  occ('ev-point', 'Point d\'équipe chantiers', 2 * DAY, 60, { thread: { id: 'th-brief', accessible: true, name: 'Brief du matin', type: 'vocal', spaceId: 's-chantiers' } }),
];

const homeQuick = (label: string) => [...document.querySelectorAll<HTMLElement>('.home-quick')].find((b) => b.textContent?.includes(label)) ?? null;

const scene: Scene = {
  id: 'accueil',
  dir: '01-prise-en-main',
  route: {
    name: 'OrgHome', path: '/:orgId', params: { orgId: ORG_ID },
    // router.ts importe OrgHome en dur et OrgHome y remonte (useEventThread) : comme dans l'app, le routeur d'abord.
    component: () => import('@/router').then(() => import('@/views/OrgSpace/views/OrgHome.vue')),
  },
  extraRoutes: ['TasksGlobal', 'AgendaGlobal', 'SpaceView', 'SpaceThreadView', 'OrgChat'],
  viewport: { width: 1280, height: 1000 },
  setup() {
    setupThreads();
    // Dans l'app, openedOrg.members liste tous les membres : la grande carte en tire le total (« … sur 1 240 »).
    const org = openedOrg.value as any;
    const filler = Array.from({ length: 1240 - org.members.length }, (_, i) => ({
      id: `m-x${i}`, organizationId: ORG_ID, userId: `u-x${i}`, role: 'member',
      user: { id: `u-x${i}`, name: `Membre ${i + 1}`, email: `u-x${i}@exemple.invalid` },
    }));
    org.members = [...org.members, ...filler];
  },
  api: [
    ['/api/notifications', { notifications, total: notifications.length, unreadCount: notifications.length }],
    ['/api/tasks/[^/]+/lists/me', { lists: [], unlistedTasks: myTasks }],
    ['/api/orgs/[^/]+/agenda/events', { occurrences }],
  ],
  async prepare() {
    fireSocket('voc:update', { threadId: 'th-brief', participants: [{ identity: 'u-hugo', isSpeaking: true }, { identity: 'u-julien' }, { identity: 'u-karim' }] });
    fireSocket('voc:update', { threadId: 'th-revue', participants: [{ identity: 'u-ines' }, { identity: 'u-sophie' }] });
    await waitFor(() => document.querySelector('.notifications-card li, .notifications-card button'));
    await sleep(800);
  },
  annotations: [
    { n: 1, target: () => document.querySelector<HTMLElement>('.home-finding'), pad: 6, corner: 'tl' },
    { n: 2, target: () => homeQuick('Tableau blanc')?.parentElement ?? null, pad: 4, corner: 'bl' },
    { n: 3, target: () => document.querySelector<HTMLElement>('.next-card'), pad: 2, corner: 'tr' },
    { n: 4, target: () => document.querySelector<HTMLElement>('.notifications-card'), pad: 2, corner: 'tl' },
    { n: 5, target: () => [...document.querySelectorAll<HTMLElement>('section.dash-card')].find((c) => c.querySelector('h3')?.textContent?.includes('Les prochaines heures')) ?? null, pad: 2, corner: 'tr' },
  ],
};

export default scene;
