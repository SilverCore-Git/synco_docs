// La page Synco AI, nouvelle conversation : chapitre 03-synco-ai/premiers-pas.md.
import type { Scene } from '../../scene';
import { ORG_ID, ago, HOUR, DAY } from '../../fixtures';
import { APP_ROUTES, buttonWith, orgLayout, sleep, waitFor } from '../prise-en-main/_data';
import { setupAi } from './_data';

const sessions = [
  { id: 'ai-1', title: 'Devis en attente de relance', createdAt: ago(2 * HOUR), updatedAt: ago(2 * HOUR), provider: 'cloud' },
  { id: 'ai-2', title: 'Planning des poses de janvier', createdAt: ago(DAY), updatedAt: ago(DAY), provider: 'cloud' },
  { id: 'ai-3', title: 'Résumé du compte rendu Bréval', createdAt: ago(3 * DAY), updatedAt: ago(3 * DAY), provider: 'cloud' },
];

const scene: Scene = {
  id: 'page-synco-ai',
  dir: '03-synco-ai',
  route: { name: 'OrgAI', path: '/:orgId/ai', params: { orgId: ORG_ID }, component: orgLayout(() => import('@/views/OrgSpace/views/OrgAI.vue'), { members: false }) },
  extraRoutes: APP_ROUTES,
  setup: setupAi,
  viewport: { width: 1280, height: 800 },
  api: [
    ['/api/orgs/[^/]+/ai/sessions', sessions],
  ],
  async prepare() {
    await waitFor(() => document.querySelector('textarea'));
    await sleep(800);
  },
  annotations: [
    { n: 1, target: () => buttonWith('Nouveau chat'), pad: 4, corner: 'tr' },
    { n: 2, target: () => sessions.map((x) => [...document.querySelectorAll<HTMLElement>('.org-layout-page > :nth-child(2) .truncate')].find((e) => x.title.startsWith(e.textContent!.trim().replace(/…|\.\.\.$/, '').slice(0, 10)))?.parentElement ?? null).filter((e): e is HTMLElement => !!e), pad: 4, corner: 'tr' },
    { n: 3, target: () => document.querySelector<HTMLElement>('textarea'), pad: 4, corner: 'tl' },
    { n: 4, target: '[aria-label="Choisir le fournisseur et le modèle"]', pad: 4, corner: 'bl' },
    { n: 5, target: '[aria-label="Profondeur de réflexion"]', pad: 4, corner: 'br' },
  ],
};

export default scene;
