// La fenêtre Paramètres du compte, onglet Mon profil : chapitre 01-prise-en-main/profil-et-reglages.md.
import type { Scene } from '../../scene';
import { user, organizations } from '@/assets/var';
import { ORG_ID, org } from '../../fixtures';
import { blankRoute, settingsWindow, sleep, waitFor } from './_data';

const OTHER = 'org-cooperative';

/** Le bloc qui suit un intertitre h4 (« Identité », « Aperçu ») : son plus proche ancêtre « space-y ». */
const headingBlock = (title: string): HTMLElement | null => {
  const h = [...document.querySelectorAll<HTMLElement>('h4')].find((x) => x.textContent?.trim() === title);
  return h?.closest<HTMLElement>('[class*="space-y-"]') ?? null;
};

const scene: Scene = {
  id: 'profil',
  dir: '01-prise-en-main',
  route: blankRoute,
  extras: [settingsWindow('account')],
  viewport: { width: 1280, height: 900 },
  setup() {
    // Une seconde organisation, pour que la visibilité par organisation ait un sens.
    organizations.value = [org, { ...org, id: OTHER, name: 'Coopérative Solaire du Médoc', members: [], spaces: [] }] as any;
    Object.assign(user.value as any, {
      firstName: 'Camille', lastName: 'Roche', job: 'Cheffe de projet photovoltaïque',
      description: 'Je coordonne les chantiers de toiture solaire de la région bordelaise, de l\'étude à la mise en service.',
      profile: {
        version: 1,
        blocks: [
          { id: 'b-pos', type: 'positions', orgIds: null, items: [
            { id: 'p1', title: 'Cheffe de projet photovoltaïque', team: 'Chantiers', since: '2023-04', primary: true },
          ] },
          { id: 'b-skills', type: 'skills', orgIds: [ORG_ID], items: [
            { id: 's1', label: 'Calepinage', level: 'expert' },
            { id: 's2', label: 'Raccordement Enedis', level: 'confirme' },
            { id: 's3', label: 'Sécurité en toiture', level: 'confirme' },
          ] },
          { id: 'b-lang', type: 'languages', orgIds: null, items: [
            { id: 'l1', label: 'Français', level: 'natif' },
            { id: 'l2', label: 'Anglais', level: 'professionnel' },
          ] },
        ],
      },
    });
  },
  async prepare() {
    await waitFor(() => document.querySelector('aside button.tab'));
    await sleep(600);
  },
  annotations: [
    { n: 1, target: () => [...document.querySelectorAll<HTMLElement>('aside button.tab')], pad: 4, corner: 'tr' },
    { n: 2, target: () => headingBlock('Identité'), pad: 6, corner: 'tl' },
    { n: 3, target: '[title="Qui peut voir cette section"]', corner: 'tl' },
    { n: 4, target: () => document.querySelector<HTMLElement>('[title="Monter"]')?.parentElement ?? null, pad: 4, corner: 'tr' },
    { n: 5, target: () => headingBlock('Aperçu'), pad: 6, corner: 'tr' },
  ],
};

export default scene;
