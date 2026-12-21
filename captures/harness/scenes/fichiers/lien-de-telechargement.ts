// La fenêtre Liens de téléchargement d'un fichier, mode Utilisateurs Synco avec un destinataire choisi :
// chapitre 04-fichiers/partager-un-fichier.md.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { files, folders, spaceId } from './_data';

const planning = files.find((f) => f.originalName === 'Planning janvier.pdf')!;

// POST /orgs/:orgId/links/recipients/lookup : le compte Synco trouvé par son adresse e-mail.
const recipient = {
  userId: 'u-ext-moreau', name: 'Élodie Marchand', avatarUrl: null, publicKey: '{}',
  fingerprint: '3f9ac21b7e5d04c8a1f6b2e9d7c35a10',
};

const buttonWith = (text: string) =>
  [...document.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent?.trim().startsWith(text)) ?? null;
const labelBlock = (text: string): HTMLElement | null => {
  const label = [...document.querySelectorAll<HTMLElement>('label')].find((l) => l.textContent?.trim() === text);
  return label?.parentElement ?? null;
};
/** Le plus petit bloc qui contient les deux champs « Expire dans » et « Téléchargements maximum ». */
const limitsBlock = (): HTMLElement | null => {
  const a = labelBlock('Expire dans');
  const b = labelBlock('Téléchargements maximum');
  let el = a;
  while (el && b && !el.contains(b)) el = el.parentElement;
  return el;
};

const scene: Scene = {
  id: 'lien-de-telechargement',
  dir: '04-fichiers',
  route: {
    name: 'SpaceFiles', path: '/:orgId/:spaceId/files', params: { orgId: ORG_ID, spaceId },
    component: () => import('@/views/OrgSpace/views/SpaceFiles.vue'),
  },
  extras: [
    () => import('@/components/shareLinks/ShareLinkModal.vue').then((m) => ({
      default: defineComponent({
        render: () => h(m.default, { show: true, orgId: ORG_ID, itemType: 'file', itemId: planning.id, itemName: planning.originalName }),
      }),
    })),
  ],
  viewport: { width: 1280, height: 940 },
  api: [
    ['/api/spaces/[^/]+/files', { files, folders }],
    ['POST .*/recipients/lookup', recipient],
  ],
  async prepare() {
    const input = document.querySelector<HTMLInputElement>('input[placeholder="prenom.nom@exemple.fr"]');
    if (!input) return;
    input.value = 'elodie.marchand@exemple.fr';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await new Promise((r) => setTimeout(r, 600));
  },
  annotations: [
    { n: 1, target: () => [...document.querySelectorAll<HTMLElement>('nav')].find((n) => n.textContent?.includes('Nouveau lien')) ?? null, pad: 2, corner: 'tl' },
    { n: 2, target: () => labelBlock('Qui peut télécharger ?'), pad: 4, corner: 'tl' },
    { n: 3, target: limitsBlock, pad: 4, corner: 'tl' },
    { n: 4, target: () => buttonWith('Créer le lien'), corner: 'tl' },
  ],
};

export default scene;
