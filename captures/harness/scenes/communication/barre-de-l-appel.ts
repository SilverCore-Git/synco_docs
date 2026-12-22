// Un appel dans le salon vocal « Brief du matin », barre de l'appel ouverte : chapitre 02-communication/salons-vocaux.md.
// Aucun serveur LiveKit : l'état partagé de useLiveKit (salle, participants, chiffrement) est rempli à la main, avec
// des participants fictifs sans pistes audio ni vidéo.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ORG_ID, me } from '../../fixtures';
import { APP_ROUTES, setupThreads, sleep, waitFor } from '../prise-en-main/_data';

const S = 's-chantiers';
const T = 'th-brief';

const participant = (identity: string, opts: { mic?: boolean; camera?: boolean; screen?: boolean } = {}) => ({
  identity, name: identity, metadata: '', isLocal: identity === me.id,
  isMicrophoneEnabled: opts.mic ?? true, isCameraEnabled: !!opts.camera, isScreenShareEnabled: !!opts.screen,
  connectionQuality: 'excellent', audioLevel: 0, isSpeaking: false,
  trackPublications: new Map(), videoTrackPublications: new Map(), audioTrackPublications: new Map(),
  getTrackPublication: () => undefined, getTrackPublications: () => [],
  on() { return this; }, off() { return this; }, setVolume() {},
});
const people = [
  participant(me.id),
  participant('u-hugo'),
  participant('u-julien', { mic: false }),
  participant('u-karim'),
];

const layout = () => import('@/router').then(() => Promise.all([
  import('@/views/OrgSpace/components/layouts/SpaceBar.vue'),
  import('@/views/OrgSpace/components/layouts/ThreadsBar.vue'),
  import('@/views/OrgSpace/views/ThreadLayout.vue'),
  import('@/components/voice/VoiceCallPanel.vue'),
  import('@/views/OrgSpace/components/layouts/UserCard.vue'),
])).then(([SpaceBar, ThreadsBar, ThreadLayout, VoiceCallPanel, UserCard]) => ({
  default: defineComponent({
    render: () => h('div', { class: 'org-layout-page h-full w-full flex flex-row relative bg-(--bg) overflow-hidden' }, [
      h(SpaceBar.default, { class: 'h-full relative z-1' }),
      h(ThreadsBar.default, { class: 'h-full w-60 max-w-60 min-w-60' }),
      h('div', { class: 'overflow-hidden bg-(--bg3) relative flex-1 h-full min-w-0' }, [h(ThreadLayout.default, { orgId: ORG_ID, spaceId: S, threadId: T })]),
      h(VoiceCallPanel.default),
      h(UserCard.default, { isLittleScreen: false }),
    ]),
  }),
}));

const scene: Scene = {
  id: 'barre-de-l-appel',
  dir: '02-communication',
  route: { name: 'SpaceThreadView', path: '/:orgId/:spaceId/:threadId', params: { orgId: ORG_ID, spaceId: S, threadId: T }, query: { type: 'vocal' }, component: layout },
  extraRoutes: APP_ROUTES,
  viewport: { width: 1440, height: 860 },
  async setup() {
    setupThreads();
    const { default: useLiveKit } = await import('@/composables/useLiveKit');
    const lk = useLiveKit() as any;
    lk.room.value = { name: T, state: 'connected', localParticipant: people[0], remoteParticipants: new Map(people.slice(1).map((p) => [p.identity, p])), on() { return this; }, off() { return this; } };
    lk.allParticipants.value = people;
    lk.isCallE2EE.value = true;
    lk.isMicEnabled.value = true;
    lk.isConnected.value = true;
  },
  async prepare() {
    const { speakingIds } = await import('@/composables/speakingDetector');
    speakingIds.value = new Set(['u-hugo']);
    const { useCallTranscription } = await import('@/composables/useCallTranscription');
    useCallTranscription().panelOpen.value = true;
    await waitFor(() => document.querySelector('#vc-title'));
    await sleep(800);
  },
  annotations: [
    { n: 1, target: () => [...document.querySelectorAll<HTMLElement>('#capture-view *')].find((e) => e.textContent?.trim() === 'Chiffré' && e.getBoundingClientRect().width < 200 && e.getBoundingClientRect().width > 40) ?? null, pad: 4, corner: 'tr' },
    { n: 2, target: () => {
      let el = document.querySelector<HTMLElement>('[title="Partager l\'écran"]');
      while (el && !el.querySelector('[title="Raccrocher"]')) el = el.parentElement;
      return el;
    }, pad: 4, corner: 'tl' },
    { n: 3, target: () => document.querySelector<HTMLElement>('#vc-title')?.closest('header')?.lastElementChild as HTMLElement | null, pad: 4, corner: 'bl' },
    { n: 4, target: () => document.querySelector<HTMLElement>('[role="tablist"][aria-label="Barre de l\'appel"]'), pad: 2, corner: 'bl' },
    { n: 5, target: () => [...document.querySelectorAll<HTMLElement>('span')].find((e) => e.textContent?.trim() === 'En vocal')?.closest<HTMLElement>('[class*="shadow-2xl"]') ?? null, pad: 2, corner: 'tr' },
  ],
};

export default scene;
