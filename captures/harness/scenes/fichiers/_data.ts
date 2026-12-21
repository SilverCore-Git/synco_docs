// Fichiers et dossiers fictifs du space Chantiers, communs aux scènes du module Fichiers.
import { ORG_ID, ago, DAY, HOUR } from '../../fixtures';

const SPACE = 's-chantiers';
let seq = 0;

export const folder = (name: string, color: string, owner = 'u-hugo', parentId: string | null = null, specific = 0) => ({
  id: `fold-${++seq}`, name, color, orgId: ORG_ID, workspaceId: SPACE, parentId, ownerId: owner,
  createdAt: ago(30 * DAY), updatedAt: ago(2 * DAY), _count: { folderPermissions: specific },
});

export const file = (originalName: string, mimeType: string, size: number, created: string, owner = 'u-camille', folderId: string | null = null, specific = 0) => ({
  id: `file-${++seq}`, originalName, mimeType, size, ownerId: owner, orgId: ORG_ID, workspaceId: SPACE,
  folderId: folderId ?? undefined, createdAt: created, updatedAt: created, _count: { filePermissions: specific },
});

// Racine du space.
const plans = folder('Plans et études', 'blue');
const rootFolders = [
  plans,
  folder('Photos de chantier', 'green', 'u-julien'),
  folder('Sécurité', 'red', 'u-hugo', null, 1),
  folder('#point-chantiers', 'yellow', 'u-karim'),
  folder('Tâches', 'purple', 'u-camille'),
];
// Dans « Plans et études » : le dossier ouvert par les scènes.
export const openFolder = plans;
const ecole = folder('École Jean-Moulin', 'green', 'u-ines', plans.id);
const tilleuls = folder('Résidence Les Tilleuls', 'pink', 'u-thomas', plans.id, 1);
const subFolders = [ecole, tilleuls];
export const folders = [...rootFolders, ...subFolders];

export const files = [
  file('Planning janvier.pdf', 'application/pdf', 184_320, ago(3 * HOUR), 'u-camille', plans.id),
  file('Toiture Bréval — implantation.png', 'image/png', 2_480_000, ago(DAY), 'u-ines', plans.id),
  file('Devis Les Tilleuls.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 96_000, ago(2 * DAY), 'u-thomas', plans.id),
  file('Compte-rendu réunion.md', 'text/markdown', 4_200, ago(4 * DAY), 'u-camille', plans.id),
  file('Atelier implantation.excalidraw', 'application/vnd.excalidraw+json', 38_000, ago(6 * DAY), 'u-hugo', plans.id),
  file('Visite de chantier.mp4', 'video/mp4', 148_000_000, ago(9 * DAY), 'u-julien'),
  file('Calepinage v3.pdf', 'application/pdf', 1_200_000, ago(5 * DAY), 'u-ines', ecole.id),
  file('Note de calcul.pdf', 'application/pdf', 640_000, ago(7 * DAY), 'u-ines', ecole.id),
  file('Relevé toiture.jpg', 'image/jpeg', 3_100_000, ago(8 * DAY), 'u-julien', ecole.id),
  file('Contrat signé.pdf', 'application/pdf', 410_000, ago(11 * DAY), 'u-thomas', tilleuls.id),
];

export const spaceId = SPACE;
