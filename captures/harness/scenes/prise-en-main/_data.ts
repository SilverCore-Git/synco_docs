// Éléments communs aux scènes de 01-prise-en-main : la fenêtre Paramètres du compte, montée ouverte sur un onglet.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { openedOrg } from '@/assets/var';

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

/** Salons texte et vocaux des spaces d'Ondine Énergie (les fixtures communes n'en ont pas). */
export const THREADS: Record<string, Array<[string, string, 'text' | 'vocal']>> = {
  's-chantiers': [['th-breval', 'chantier-breval', 'text'], ['th-planning', 'planning-poses', 'text'], ['th-securite', 'securite', 'text'], ['th-brief', 'Brief du matin', 'vocal']],
  's-commercial': [['th-devis', 'devis-en-cours', 'text'], ['th-clients', 'relances-clients', 'text'], ['th-point-co', 'Point commercial', 'vocal']],
  's-etudes': [['th-calepinage', 'calepinage', 'text'], ['th-raccordement', 'raccordements', 'text'], ['th-revue', 'Revue technique', 'vocal']],
  's-marketing': [['th-salon', 'salon-energie-2027', 'text'], ['th-site', 'site-web', 'text']],
};

/** Ajoute les salons ci-dessus aux spaces de l'organisation ouverte. */
export function setupThreads() {
  const org = openedOrg.value as any;
  // La barre latérale n'affiche un salon que rangé dans une catégorie : « Salons » pour le texte, « Vocal » pour la voix.
  org.spaces = org.spaces.map((sp: any) => ({
    ...sp,
    categories: [
      { id: `${sp.id}-cat-text`, index: 0, name: 'Salons', ownerId: sp.ownerId, membersId: sp.membersId },
      { id: `${sp.id}-cat-voice`, index: 1, name: 'Vocal', ownerId: sp.ownerId, membersId: sp.membersId },
    ],
    threads: (THREADS[sp.id] ?? []).map(([id, name, type], i) => ({
      id, name, type, spaceId: sp.id, orgId: sp.orgId, categoryId: `${sp.id}-cat-${type === 'vocal' ? 'voice' : 'text'}`,
      position: i, isPrivate: false, isReadOnly: false,
    })),
  }));
}
