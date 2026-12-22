// Éléments communs aux scènes de 01-prise-en-main : la fenêtre Paramètres du compte, montée ouverte sur un onglet.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';

/** Une route vide derrière une fenêtre plein écran : rien d'autre à simuler. */
export const blankRoute: Scene['route'] = {
  name: 'OrgHome', path: '/:orgId', params: { orgId: ORG_ID },
  component: async () => ({ default: defineComponent({ render: () => h('div', { class: 'flex-1 bg-(--bg)' }) }) }),
};

/** La fenêtre Paramètres du compte, ouverte sur `tab` (account, devices, security, appearance, notifications). */
export const settingsWindow = (tab: string) => () => import('@/components/windows/UserSettings.vue')
  .then((m) => ({ default: defineComponent({ render: () => h(m.default, { isOpen: true, initialTab: tab }) }) }));

/** Le bouton de la fenêtre dont le texte vaut exactement `text`. */
export const buttonWith = (text: string, root: ParentNode = document): HTMLElement | null =>
  [...root.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent?.replace(/\s+/g, ' ').trim() === text) ?? null;

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Attend qu'un élément apparaisse (composants chargés à la demande), 8 s au plus. */
export async function waitFor<T>(find: () => T | null | undefined, ms = 8000): Promise<T | null> {
  for (let t = 0; t < ms; t += 100) {
    const el = find();
    if (el) return el;
    await sleep(100);
  }
  return null;
}
