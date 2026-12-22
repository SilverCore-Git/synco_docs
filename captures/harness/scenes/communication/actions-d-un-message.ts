// Quelques messages du salon #chantier-breval, la barre d'actions d'un message affichée (survol) :
// chapitre 02-communication/messages.md. La liste de messages seule : les messages fictifs arrivent déjà
// déchiffrés (ThreadMessage reçoit le texte en clair) et passent par le vrai canal du salon.
import { computed, defineComponent, h, provide, ref } from 'vue';
import type { Scene } from '../../scene';
import { usePermissions } from '@/composables/usePermissions';
import { PERMISSION_KEYS } from '@/config/permissions.config';
import { ORG_ID, users, me, ago } from '../../fixtures';
import { APP_ROUTES, setupThreads, sleep, waitFor } from '../prise-en-main/_data';

const S = 's-chantiers';
const T = 'th-breval';
const MIN = 60 * 1000;

let seq = 0;
const message = (sender: string, content: string, at: number, extra: Record<string, unknown> = {}) => ({
  id: `msg-${++seq}`, threadId: T, senderId: sender, replyToId: null, transferId: null, content, nonce: `n-${seq}`, iv: null,
  authState: 'verified', edited: false, createdAt: ago(at), updatedAt: ago(at), reactions: {}, sender: users[sender], files: [],
  ...extra,
});

const photos = message('u-hugo', 'Toiture sud terminée, il reste le pan nord. Je passe la nacelle à Julien demain matin.', 42 * MIN, {
  reactions: { '👍': { count: 2, users: [{ id: 'u-camille', name: 'Camille Roche' }, { id: 'u-julien', name: 'Julien Moreau' }] } },
});
const messages = [
  photos,
  message('u-julien', 'Ça marche, je récupère les clés au dépôt à 7 h.', 38 * MIN),
  message(me.id, 'Parfait. Pensez à **recontrôler la ligne de vie** avant de monter, le plan de prévention est dans les fichiers du space.', 30 * MIN, {
    replyToId: photos.id, replyMessage: photos, edited: true, pinnedAt: ago(25 * MIN),
  }),
  message('u-karim', 'Météo : vent fort annoncé jeudi après-midi, prévoir la fin de pose le matin.', 12 * MIN, {
    senderId: null, sender: undefined, isWebhook: true, webhookId: 'wh-meteo', webhookName: 'Alerte météo chantiers',
  }),
];

const list = () => import('@/router').then(() => Promise.all([
  import('@/views/OrgSpace/components/common/ThreadMessage.vue'),
  import('@/composables/messageChannel'),
  import('../../mocks/useWSocket'),
  import('@/composables/usePinnedMessages'),
])).then(([ThreadMessage, channelMod, socketMod, pins]) => ({
  default: defineComponent({
    setup() {
      const socket = ref<any>(null);
      void socketMod.default().then((s: any) => { socket.value = s.value; });
      const channel = channelMod.createThreadMessageChannel({
        thread: computed(() => ({ id: T, name: 'chantier-breval', type: 'text', spaceId: S } as any)),
        spaceId: () => S, encryptionKey: ref(null), canWrite: ref(true), socket,
      });
      provide(channelMod.MESSAGE_CHANNEL_KEY, channel);
      // Le salon s'enregistre comme hôte des épingles, comme ThreadView ; le serveur répond qu'on peut épingler.
      socketMod.answerSocket('pins:status', () => ({ count: 1, canPin: true }));
      pins.registerPinnedHost({ kind: 'thread', target: { threadId: T }, decrypt: async (m) => m, jumpTo: async () => {}, applyPin: () => {} });
      return () => h('div', { class: 'flex-1 h-full bg-(--bg3) overflow-hidden flex flex-col justify-end py-4' },
        messages.map((m, i) => h(ThreadMessage.default, { key: m.id, msg: m as any, isStacked: i === 1 })));
    },
  }),
}));

/** La ligne d'un message : l'ancêtre « group » le plus haut qui porte son texte. */
const rowOf = (text: string) => [...document.querySelectorAll<HTMLElement>('#capture-view .group')]
  .find((g) => g.textContent?.includes(text) && !g.parentElement?.closest('.group')) ?? null;

const scene: Scene = {
  id: 'actions-d-un-message',
  dir: '02-communication',
  route: { name: 'SpaceThreadView', path: '/:orgId/:spaceId/:threadId', params: { orgId: ORG_ID, spaceId: S, threadId: T }, component: list },
  extraRoutes: APP_ROUTES,
  viewport: { width: 1000, height: 400 },
  setup() {
    setupThreads();
    const p = usePermissions(ref(ORG_ID));
    void p.fetchPermissions();
    void p.fetchPermissions(S);
  },
  api: [
    ['/api/orgs/[^/]+/my-permissions', { permissions: Object.fromEntries(PERMISSION_KEYS.map((k) => [k, true])) }],
  ],
  async prepare() {
    const row = await waitFor(() => rowOf('recontrôler la ligne de vie'));
    if (row) {
      // État de survol : mouseenter pour le composant, et l'affichage « group-hover » de sa barre forcé en CSS.
      row.setAttribute('data-capture-hover', '');
      const style = document.createElement('style');
      style.textContent = '[data-capture-hover] .group-hover\\:flex { display: flex !important; }';
      document.head.append(style);
      row.dispatchEvent(new MouseEvent('mouseenter'));
      row.querySelector<HTMLElement>('[class*="z-20"]')?.parentElement?.dispatchEvent(new MouseEvent('mouseenter'));
    }
    await sleep(700);
  },
  annotations: [
    { n: 1, target: () => document.querySelector<HTMLElement>('[data-capture-hover] .sdropdown'), pad: 3, corner: 'tr' },
    { n: 2, target: () => [...document.querySelectorAll<HTMLElement>('#capture-view span, #capture-view div')].find((e) => e.textContent?.trim() === '2' && e.closest('button'))?.closest<HTMLElement>('button') ?? null, pad: 3, corner: 'tr' },
    { n: 3, target: () => rowOf('recontrôler la ligne de vie')?.querySelector<HTMLElement>('[class*="group/reply"], .group\\/reply') ?? [...document.querySelectorAll<HTMLElement>('#capture-view *')].find((e) => e.textContent?.trim().startsWith('@Hugo Lefèvre') && e.getBoundingClientRect().height < 40) ?? null, pad: 3, corner: 'tl' },
    { n: 4, target: () => document.querySelector<HTMLElement>('[aria-label="Message épinglé"]'), pad: 10, corner: 'tr' },
    { n: 5, target: () => [...document.querySelectorAll<HTMLElement>('#capture-view span')].find((e) => e.textContent?.includes('BOT') && e.textContent?.includes('Non chiffré') && e.children.length <= 3) ?? null, pad: 3, corner: 'bl' },
  ],
};

export default scene;
