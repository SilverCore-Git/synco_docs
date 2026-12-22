// Config du banc de capture. Ce dossier est copié dans un checkout de synco_app (dans .docs-captures/) par
// scripts/captures.mjs : la config de l'app s'applique (alias @, Vue, Tailwind), et les modules qui parlent au
// réseau ou à Keycloak sont remplacés par les simulations de mocks/.
import { mergeConfig, type Plugin } from 'vite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import base from '../vite.config';

const here = fileURLToPath(new URL('.', import.meta.url));
const app = path.resolve(here, '..');

// Remplacement par chemin résolu : attrape aussi les imports relatifs (`../keycloak`).
const MOCKS: Record<string, string> = {
  [path.join(app, 'src/assets/keycloak.ts')]: path.join(here, 'mocks/keycloak.ts'),
  [path.join(app, 'src/assets/utils/sfetch.ts')]: path.join(here, 'mocks/sfetch.ts'),
  [path.join(app, 'src/composables/useWSocket.ts')]: path.join(here, 'mocks/useWSocket.ts'),
  [path.join(app, 'src/services/aiRuntimeUi.ts')]: path.join(here, 'mocks/aiRuntimeUi.ts'),
  [path.join(app, 'src/assets/utils/downloadFile.ts')]: path.join(here, 'mocks/downloadFile.ts'),
  [path.join(app, 'src/assets/e2eeV4/session.ts')]: path.join(here, 'mocks/e2eeSession.ts'),
  [path.join(app, 'src/assets/e2eeV4/runtime.ts')]: path.join(here, 'mocks/e2eeRuntime.ts'),
  [path.join(app, 'src/assets/deviceVault/localDevice.ts')]: path.join(here, 'mocks/localDevice.ts'),
  [path.join(app, 'src/services/whiteboard/boardController.ts')]: path.join(here, 'mocks/boardController.ts'),
};

const mockPlugin: Plugin = {
  name: 'docs-captures-mocks',
  enforce: 'pre',
  async resolveId(source, importer, options) {
    if (!importer || importer.startsWith(here)) return null;
    const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
    return resolved && MOCKS[resolved.id] ? MOCKS[resolved.id] : null;
  },
};

const merged = mergeConfig(base as any, { plugins: [mockPlugin] });
// Racine = l'app : Tailwind y détecte ses sources ; le banc est servi sous /.docs-captures/.
merged.root = app;
// node_modules peut être un lien (worktree) : on autorise aussi sa cible.
const modules = fs.realpathSync(path.join(app, 'node_modules'));
merged.server = { host: '127.0.0.1', port: Number(process.env.CAPTURES_PORT), strictPort: true, https: undefined as any, fs: { allow: [app, modules] } };
export default merged;
