// La visionneuse sur un fichier Markdown en cours de modification : chapitre 04-fichiers/apercu-et-edition.md.
import { defineComponent, h } from 'vue';
import type { Scene } from '../../scene';
import { ORG_ID, me, ago, DAY } from '../../fixtures';
import { setCaptureFile } from '../../mocks/downloadFile';
import { blankRoute, buttonWith, sleep, waitFor } from '../prise-en-main/_data';

const TEXT = `# Compte rendu — chantier Bréval

**Date :** visite du mardi matin
**Présents :** Hugo Lefèvre, Julien Moreau, Camille Roche

## Avancement

- Pose des rails terminée sur le pan sud.
- 18 panneaux sur 24 posés ; reprise jeudi.
- Onduleur livré, en attente du raccordement.

## Points de vigilance

1. Ligne de vie à recontrôler avant la reprise.
2. Prévoir la nacelle pour le pan nord.
`;

const file = {
  id: 'f-cr-breval', originalName: 'compte-rendu-breval.md', mimeType: 'text/markdown', size: TEXT.length,
  ownerId: me.id, workspaceId: 's-chantiers', folderId: null, createdAt: ago(DAY), updatedAt: ago(DAY),
};

const scene: Scene = {
  id: 'modifier-un-fichier-texte',
  dir: '04-fichiers',
  route: blankRoute,
  extras: [() => import('@/views/OrgSpace/components/popup/FileViewer.vue').then((m) => ({
    default: defineComponent({ render: () => h(m.default, { isOpen: true, file }) }),
  }))],
  viewport: { width: 1280, height: 640 },
  setup() {
    setCaptureFile(TEXT, { originalName: file.originalName, mimeType: file.mimeType, workspaceId: 's-chantiers', orgId: ORG_ID });
  },
  async prepare() {
    (await waitFor(() => buttonWith('Édition')))?.click();
    // Une ligne ajoutée dans l'éditeur : le bouton Enregistrer apparaît.
    const monaco = await import('monaco-editor');
    const editor = await waitFor(() => monaco.editor.getEditors()[0]);
    if (editor) {
      const model = editor.getModel()!;
      const end = model.getFullModelRange().getEndPosition();
      editor.executeEdits('capture', [{ range: new monaco.Range(end.lineNumber, end.column, end.lineNumber, end.column), text: '3. Commander les fixations K2 manquantes.\n' }]);
      editor.setPosition({ lineNumber: end.lineNumber, column: 42 });
    }
    await waitFor(() => buttonWith('Enregistrer'));
    await sleep(600);
  },
  annotations: [
    { n: 1, target: () => [...document.querySelectorAll<HTMLElement>('h3')].find((e) => e.textContent?.trim() === file.originalName) ?? null, corner: 'bl' },
    { n: 2, target: () => buttonWith('Édition')?.parentElement ?? null, pad: 4, corner: 'bl' },
    { n: 3, target: () => buttonWith('Enregistrer'), pad: 4, corner: 'bl' },
    { n: 4, target: () => [document.querySelector<HTMLElement>('button[title="Télécharger"]')!, document.querySelector<HTMLElement>('button[title="Supprimer"]')!].filter(Boolean), pad: 4, corner: 'br' },
    { n: 5, target: () => document.querySelector<HTMLElement>('.monaco-editor'), pad: -10, corner: 'tl' },
  ],
};

export default scene;
