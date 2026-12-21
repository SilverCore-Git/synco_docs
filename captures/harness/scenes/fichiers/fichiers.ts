// Le gestionnaire de fichiers du space Chantiers : chapitre 04-fichiers/parcourir-et-organiser.md.
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { files, folders, openFolder, spaceId } from './_data';

/** La carte (ancêtre cliquable) qui porte ce texte, dans la vue. */
const cardWith = (text: string): HTMLElement | null => {
  const label = [...document.querySelectorAll<HTMLElement>('#capture-view p, #capture-view span, #capture-view h3, #capture-view h4')]
    .find((el) => el.textContent?.trim() === text);
  return label?.closest<HTMLElement>('[draggable="true"]') ?? null;
};

/** Le fil d'Ariane : le plus petit bloc qui contient « Racine » et le dossier ouvert. */
const breadcrumb = (): HTMLElement | null => {
  const root = [...document.querySelectorAll<HTMLElement>('#capture-view button')].find((b) => b.textContent?.trim() === 'Racine');
  let el = root?.parentElement ?? null;
  while (el && !el.textContent?.includes(openFolder.name)) el = el.parentElement;
  return el;
};

const scene: Scene = {
  id: 'fichiers',
  dir: '04-fichiers',
  route: {
    name: 'SpaceFiles', path: '/:orgId/:spaceId/files', params: { orgId: ORG_ID, spaceId }, query: { folderId: openFolder.id },
    component: () => import('@/views/OrgSpace/views/SpaceFiles.vue'),
  },
  viewport: { width: 1280, height: 760 },
  api: [
    ['/api/spaces/[^/]+/files', { files, folders }],
  ],
  annotations: [
    { n: 1, target: breadcrumb, pad: 4, corner: 'tr' },
    { n: 2, target: 'input[placeholder="Rechercher un fichier ou un dossier..."]', corner: 'tl' },
    { n: 3, target: 'button[title="Créer ou importer"]', corner: 'tl' },
    { n: 4, target: () => cardWith('École Jean-Moulin'), pad: 4, corner: 'tl' },
    { n: 5, target: () => cardWith('Planning janvier.pdf'), pad: 4, corner: 'tl' },
  ],
};

export default scene;
