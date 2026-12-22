// La fenêtre des réglages personnels de Synco AI, onglet Agent : chapitre 03-synco-ai/reglages-utilisateur.md.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { blankRoute, sleep, waitFor } from '../prise-en-main/_data';

const feature = (f: string, allowed: boolean, enabled = false, extra: Record<string, unknown> = {}) => ({ feature: f, allowed, enabled, warningVersion: 1, ...extra });
const sectionOf = (title: string): HTMLElement | null =>
  [...document.querySelectorAll<HTMLElement>('section.row')].find((s) => s.querySelector('h4')?.textContent?.includes(title)) ?? null;

const scene: Scene = {
  id: 'reglages-agent',
  dir: '03-synco-ai',
  route: blankRoute,
  extras: [() => import('@/components/windows/AiSettings.vue').then((m) => ({ default: defineComponent({ render: () => h(m.default, { show: true }) }) }))],
  viewport: { width: 1280, height: 900 },
  api: [
    ['/api/orgs/[^/]+/ai/feature-policies/me', { features: [
      feature('runtime_mode', true), feature('autonomous_mode', true), feature('tool_auto_accept', true),
      feature('web_access', true, true, { provider: 'brave', via: 'runtime' }),
    ] }],
    ['/api/orgs/[^/]+/ai/plans/summary', { toValidate: 0 }],
    ['/api/orgs/[^/]+/ai/runtime/delegations/me', {}],
  ],
  async prepare() {
    // Deux actions déjà « toujours acceptées » (réglage de l'utilisateur, cache partagé de useSettingsItem).
    const { default: useSettingsItem } = await import('@/composables/useSettingsItem');
    useSettingsItem(`ai_auto_accept_${ORG_ID}`, '[]').Item.value = JSON.stringify(['thread.create', 'folder.create']);
    await waitFor(() => sectionOf('Confirmations'));
    await sleep(700);
  },
  annotations: [
    { n: 1, target: () => {
      const labels = ['Agent', 'Statistiques', 'Mes fournisseurs', 'Mémoire', 'Modèles locaux', 'Débogage'];
      return [...document.querySelectorAll<HTMLElement>('button')].filter((b) => labels.includes(b.textContent?.trim() ?? '') && b.closest('aside'));
    }, pad: 4, corner: 'tr' },
    { n: 2, target: () => sectionOf('Où tourne l\'agent')?.querySelector<HTMLElement>('.card') ?? null, pad: 2, corner: 'tl' },
    { n: 3, target: () => sectionOf('Mode autonome')?.querySelector<HTMLElement>('.card') ?? null, pad: 2, corner: 'tl' },
    { n: 4, target: () => sectionOf('Accès web')?.querySelector<HTMLElement>('.card') ?? null, pad: 2, corner: 'tl' },
    { n: 5, target: () => sectionOf('Confirmations')?.querySelector<HTMLElement>('.card') ?? null, pad: 2, corner: 'tl' },
  ],
};

export default scene;
