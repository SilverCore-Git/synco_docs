// La fenêtre Gérer les accès du dossier « Sécurité », par-dessus les fichiers du space : chapitre
// 04-fichiers/droits-et-acces.md.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ORG_ID } from '../../fixtures';
import { files, folders, spaceId } from './_data';

const securite = folders.find((f) => f.name === 'Sécurité')!;

// GET /orgs/:orgId/folders/:id/access : accès de chaque membre du space (soi-même exclu).
const access = {
  canManage: true,
  members: [
    { userId: 'u-hugo', override: null, inherited: 'write', effective: 'write', locked: 'owner' },
    { userId: 'u-karim', override: null, inherited: 'write', effective: 'write', locked: 'org-owner' },
    { userId: 'u-ines', override: null, inherited: 'read', effective: 'read', locked: null },
    { userId: 'u-julien', override: 'none', inherited: 'read', effective: 'none', locked: null },
    { userId: 'u-thomas', override: 'write', inherited: 'read', effective: 'write', locked: null },
    { userId: 'u-sophie', override: null, inherited: 'read', effective: 'read', locked: 'superior' },
  ],
};

/** La ligne d'un membre : l'ancêtre de son nom qui porte aussi les boutons Aucun / Voir / Modifier. */
const rowOf = (name: string): HTMLElement | null => {
  const title = [...document.querySelectorAll<HTMLElement>('h4')].find((x) => x.textContent?.trim() === name);
  let el = title?.parentElement ?? null;
  while (el && el.querySelectorAll('button').length < 3) el = el.parentElement;
  return el;
};

const scene: Scene = {
  id: 'gerer-les-acces',
  dir: '04-fichiers',
  route: {
    name: 'SpaceFiles', path: '/:orgId/:spaceId/files', params: { orgId: ORG_ID, spaceId },
    component: () => import('@/views/OrgSpace/views/SpaceFiles.vue'),
  },
  extras: [
    () => import('@/components/permissions/ManageAccessModal.vue').then((m) => ({
      default: defineComponent({
        render: () => h(m.default, { show: true, itemType: 'folder', itemId: securite.id, itemName: securite.name, spaceId }),
      }),
    })),
  ],
  viewport: { width: 1280, height: 860 },
  api: [
    ['/api/spaces/[^/]+/files', { files, folders }],
    ['/api/orgs/[^/]+/folders/[^/]+/access', access],
  ],
  annotations: [
    { n: 1, target: () => [...document.querySelectorAll<HTMLElement>('p')].find((p) => p.textContent?.includes('ne voit pas le dossier')) ?? null, pad: 4, corner: 'tl' },
    { n: 2, target: () => rowOf('Inès Benali'), pad: 2, corner: 'tl' },
    { n: 3, target: () => rowOf('Karim Haddad'), pad: 2, corner: 'tl' },
  ],
};

export default scene;
