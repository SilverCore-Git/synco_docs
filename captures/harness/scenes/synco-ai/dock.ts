// Le dock Synco AI ouvert sur l'accueil, avec une conversation réduite : chapitre 03-synco-ai/dock-agent.md.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ORG_ID, ago, HOUR, DAY } from '../../fixtures';
import accueil from '../prise-en-main/accueil';
import { sleep, waitFor } from '../prise-en-main/_data';
import { setupAi } from './_data';

const sessions = [
  { id: 'ai-1', title: 'Devis en attente de relance', createdAt: ago(2 * HOUR), updatedAt: ago(2 * HOUR), provider: 'anthropic' },
  { id: 'ai-2', title: 'Planning des poses de janvier', createdAt: ago(DAY), updatedAt: ago(DAY), provider: 'anthropic' },
  { id: 'ai-3', title: 'Résumé du compte rendu Bréval', createdAt: ago(3 * DAY), updatedAt: ago(3 * DAY), provider: 'anthropic' },
  { id: 'ai-4', title: 'Fiche produit Toiture 9 kWc', createdAt: ago(5 * DAY), updatedAt: ago(5 * DAY), provider: 'anthropic' },
];

const scene: Scene = {
  ...accueil,
  id: 'dock',
  dir: '03-synco-ai',
  // Le même conteneur que dans App.vue : la colonne flotte en bas à droite, par-dessus la page.
  extras: [() => import('@/components/agentDock/AgentDockColumn.vue').then((m) => ({ default: defineComponent({
    render: () => h('div', { class: 'fixed bottom-4 right-4 z-[1500] flex flex-col items-end gap-3 max-h-[calc(100dvh-5rem)] pointer-events-none' }, [h(m.default)]),
  }) }))],
  viewport: { width: 1280, height: 900 },
  setup() { accueil.setup?.(); setupAi(); },
  api: [
    ['/api/orgs/[^/]+/ai/sessions/ai-2', { id: 'ai-2', title: sessions[1]!.title, messages: [] }],
    ['/api/orgs/[^/]+/ai/sessions', sessions],
    ...(accueil.api ?? []),
  ],
  async prepare() {
    await accueil.prepare?.();
    const { fetchSessions } = await import('@/services/AIService');
    await fetchSessions();
    const { useAgentDock } = await import('@/composables/useAgentDock');
    const dock = useAgentDock();
    const bar = dock.openSession(ORG_ID, 'ai-2', sessions[1]!.title);
    dock.minimize(bar.key);
    dock.openNew(ORG_ID, { choose: true });
    await waitFor(() => [...document.querySelectorAll('button')].find((b) => b.textContent?.includes('Nouvelle conversation')));
    await sleep(900);
  },
  annotations: [
    { n: 1, target: () => document.querySelector<HTMLElement>('.agent-bar'), pad: 3, corner: 'tl' },
    { n: 2, target: () => document.querySelector<HTMLElement>('.close-all'), pad: 3, corner: 'tl' },
    { n: 3, target: () => [...document.querySelectorAll<HTMLElement>('.agent-card header .br-btn, .agent-card .br-btn')].filter((b) => b.closest('.agent-card') && b.getBoundingClientRect().top < (document.querySelector('.agent-card')!.getBoundingClientRect().top + 60)), pad: 4, corner: 'bl' },
    { n: 4, target: () => [...document.querySelectorAll<HTMLElement>('.agent-card button')].find((b) => b.textContent?.trim() === 'Nouvelle conversation') ?? null, pad: 4, corner: 'tl' },
    { n: 5, target: () => [...document.querySelectorAll<HTMLElement>('.agent-card button')].filter((b) => sessions.some((x) => b.textContent?.includes(x.title))), pad: 4, corner: 'tl' },
  ],
};

export default scene;
