// L'historique des notifications, dans Paramètres › Notifications : chapitre 01-prise-en-main/notifications.md.
import type { Scene } from '../../scene';
import { me, ago, HOUR, DAY } from '../../fixtures';
import { blankRoute, settingsWindow, buttonWith, sleep, waitFor } from './_data';

const MIN = 60 * 1000;
let seq = 0;
const n = (type: string, title: string, body: string, at: number, opts: { read?: boolean; from?: string; route?: string } = {}) => ({
  id: `n-${++seq}`, userId: me.id, type, title, body, isRead: !!opts.read, isSent: true, createdAt: ago(at),
  ...(opts.from ? { sender: { id: `u-${seq}`, email: 'x@exemple.invalid', displayName: opts.from } } : {}),
  data: { route: opts.route ?? '/org-ondine' },
});

// « Aujourd'hui » reste aujourd'hui quelle que soit l'heure de la capture : écarts de quelques minutes seulement.
const notifications = [
  n('MENTION', 'Hugo Lefèvre vous a mentionné dans #chantier-breval', '@Camille tu peux valider le planning ?', 4 * MIN, { from: 'Hugo Lefèvre' }),
  n('TASK_ASSIGNED', 'Nouvelle tâche : Valider le plan de calepinage', 'Inès Benali vous a assigné une tâche dans Bureau d\'études', 12 * MIN),
  n('MISSED_CALL', 'Appel manqué', 'Thomas Garnier a essayé de vous appeler', 25 * MIN, { from: 'Thomas Garnier' }),
  n('AI_TURN_DONE', 'Synco AI a terminé', 'Résumé des devis en attente prêt', 41 * MIN, { read: true }),
  n('EVENT_REMINDER', 'Rappel : Point d\'équipe chantiers', 'Demain à 9:00', DAY + 2 * HOUR, { read: true }),
  n('MESSAGE', 'Nouveau message de Léa Martin', 'La fiche produit est en ligne', DAY + 3 * HOUR, { read: true, from: 'Léa Martin' }),
  n('WORKSPACE_ADDED', 'Vous avez été ajouté au space Marketing', 'Ondine Énergie', DAY + 5 * HOUR, { read: true }),
];

const scene: Scene = {
  id: 'historique-des-notifications',
  dir: '01-prise-en-main',
  route: blankRoute,
  extras: [settingsWindow('notifications')],
  viewport: { width: 1280, height: 860 },
  api: [
    ['/api/notifications', { notifications, total: notifications.length, unreadCount: 3 }],
  ],
  async prepare() {
    const history = await waitFor(() => [...document.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent?.trim().startsWith('Historique')));
    history?.click();
    await waitFor(() => document.querySelector('li.notif-row'));
    await sleep(500);
  },
  annotations: [
    { n: 1, target: () => buttonWith('Réglages des notifications'), corner: 'tl' },
    { n: 2, target: '[role="radiogroup"][aria-label="Catégorie"]', pad: 4, corner: 'tl' },
    { n: 3, target: () => buttonWith('Non lues seulement'), corner: 'tr' },
    { n: 4, target: () => document.querySelector<HTMLElement>('li.notif-row.unread'), pad: 2, corner: 'tl' },
    { n: 5, target: () => buttonWith('Tout marquer comme lu'), corner: 'tr' },
  ],
};

export default scene;
