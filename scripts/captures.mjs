#!/usr/bin/env node
// bun run captures [scène…] : captures annotées de la doc, pour le site seulement.
//
// Monte les vraies vues de synco_app avec des données fictives (captures/harness/), les photographie dans Firefox
// headless (WebDriver BiDi, sans geckodriver) en thème clair et sombre, et écrit `docs/<dossier>/captures/<id>-
// <light|dark>.webp`. Node pur, sans dépendance : Vite vient du checkout de synco_app, l'encodage WebP de Firefox.
//
//   SYNCO_APP_DIR=../synco_app bun run captures                  toutes les scènes
//   SYNCO_APP_DIR=../synco_app bun run captures taches/mes-taches une seule
//
// SYNCO_APP_DIR : checkout de synco_app avec ses node_modules, sur le commit que décrit la doc.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HARNESS = path.join(ROOT, 'captures/harness');
const APP = process.env.SYNCO_APP_DIR ? path.resolve(process.env.SYNCO_APP_DIR) : null;
/** Un port libre, pour ne jamais tomber sur un serveur de dev déjà lancé. */
const freePort = () => new Promise((ok, ko) => {
  const srv = net.createServer();
  srv.once('error', ko);
  srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => ok(port)); });
});
const PORT = Number(process.env.CAPTURES_PORT ?? await freePort());
const THEMES = ['light', 'dark'];
const SCALE = 2;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (!APP || !fs.existsSync(path.join(APP, 'node_modules/vite'))) {
  console.error('captures : SYNCO_APP_DIR doit désigner un checkout de synco_app avec ses node_modules.');
  process.exit(1);
}

/** Scènes : captures/harness/scenes/<module>/<id>.ts, hors fichiers commençant par « _ ». */
function listScenes() {
  const dir = path.join(HARNESS, 'scenes');
  return fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) =>
    fs.readdirSync(path.join(dir, d.name)).filter((f) => f.endsWith('.ts') && !f.startsWith('_')).map((f) => `${d.name}/${f.slice(0, -3)}`)).sort();
}

const wanted = process.argv.slice(2);
const all = listScenes();
const unknown = wanted.filter((w) => !all.includes(w));
if (unknown.length) { console.error(`captures : scène inconnue ${unknown.join(', ')} (connues : ${all.join(', ')})`); process.exit(1); }
const scenes = wanted.length ? wanted : all;

// Le banc est copié dans le checkout de l'app : ses imports (vue, @/…) s'y résolvent.
const target = path.join(APP, '.docs-captures');
fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(HARNESS, target, { recursive: true });

const children = [];
const cleanup = () => { for (const c of children) { try { c.kill(); } catch { /* déjà arrêté */ } } fs.rmSync(target, { recursive: true, force: true }); };
process.on('SIGINT', () => { cleanup(); process.exit(130); });

const vite = spawn(process.execPath, [path.join(APP, 'node_modules/vite/bin/vite.js'), '--config', path.join(target, 'vite.config.ts')], {
  cwd: APP, env: { ...process.env, VITE_USE_HTTPS: 'false', CAPTURES_PORT: String(PORT) }, stdio: ['ignore', 'pipe', 'pipe'],
});
children.push(vite);
let viteLog = '';
vite.stdout.on('data', (d) => { viteLog += d; });
vite.stderr.on('data', (d) => { viteLog += d; });

const base = `http://127.0.0.1:${PORT}/.docs-captures/index.html`;
let up = false;
for (let i = 0; i < 120 && !up; i++) { await sleep(500); try { up = (await fetch(base)).ok; } catch { /* pas encore prêt */ } }
if (!up) { console.error('captures : Vite ne démarre pas\n' + viteLog); cleanup(); process.exit(1); }

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'synco-docs-captures-'));
const bidiPort = 9300 + Math.floor(Math.random() * 500);
const ff = spawn('firefox', ['--headless', '--no-remote', '--profile', profile, `--remote-debugging-port=${bidiPort}`, 'about:blank'], { stdio: 'ignore' });
children.push(ff);

let ws;
for (let i = 0; i < 60 && !ws; i++) {
  await sleep(500);
  try { const s = new WebSocket(`ws://127.0.0.1:${bidiPort}/session`); await new Promise((ok, ko) => { s.onopen = ok; s.onerror = ko; }); ws = s; } catch { /* Firefox démarre */ }
}
if (!ws) { console.error('captures : Firefox (WebDriver BiDi) injoignable'); cleanup(); process.exit(1); }

let seq = 0;
const pending = new Map();
const logs = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
  else if (d.method === 'log.entryAdded' && /^(error|warn)/.test(d.params.level)) logs.push(`${d.params.level}: ${d.params.text}`);
};
const cmd = (method, params = {}) => new Promise((ok, ko) => {
  const id = ++seq;
  pending.set(id, (d) => (d.type === 'error' ? ko(new Error(`${method} : ${d.error} ${d.message}`)) : ok(d.result)));
  ws.send(JSON.stringify({ id, method, params }));
});

let failed = 0;
try {
  await cmd('session.new', { capabilities: {} });
  await cmd('session.subscribe', { events: ['log.entryAdded'] });
  const { contexts } = await cmd('browsingContext.getTree', {});
  const context = contexts[0].context;
  const ev = async (expression) => (await cmd('script.evaluate', { expression, target: { context }, awaitPromise: true })).result;

  /** Charge la scène et attend qu'elle soit prête. Au premier chargement, Vite optimise ses dépendances et
   *  recharge la page : on réessaie alors une fois. */
  const render = async (scene, theme, viewport) => {
    for (let attempt = 0; attempt < 2; attempt++) {
      logs.length = 0;
      await cmd('browsingContext.setViewport', { context, viewport, devicePixelRatio: SCALE });
      await cmd('browsingContext.navigate', { context, url: `${base}?scene=${encodeURIComponent(scene)}&theme=${theme}`, wait: 'complete' });
      for (let i = 0; i < 160; i++) {
        await sleep(250);
        if ((await ev('window.__ready === true')).value === true) return (await ev('window.__error ?? null')).value;
      }
    }
    return 'délai dépassé';
  };

  for (const scene of scenes) {
    for (const theme of THEMES) {
      let error = await render(scene, theme, { width: 1280, height: 800 });
      const known = (await ev('JSON.stringify(window.__scene ?? null)')).value;
      // Taille propre à la scène : on refait le rendu à cette taille.
      const size = known ? JSON.parse(known)?.viewport : null;
      if (size) error = await render(scene, theme, size);
      if (error) {
        failed++;
        // Capture de diagnostic, hors docs/ : dist/ n'est pas versionné.
        const debug = path.join(ROOT, 'dist/captures-debug', `${scene.replace('/', '-')}-${theme}.png`);
        fs.mkdirSync(path.dirname(debug), { recursive: true });
        try { fs.writeFileSync(debug, Buffer.from((await cmd('browsingContext.captureScreenshot', { context })).data, 'base64')); } catch { /* page inutilisable */ }
        console.error(`✗ ${scene} (${theme}) : ${error}\n  état de la page : ${path.relative(ROOT, debug)}\n  ${logs.slice(0, 8).join('\n  ')}`);
        continue;
      }
      const info = JSON.parse((await ev('JSON.stringify(window.__scene)')).value);

      const clip = (await ev(`(() => { const s = window.__clip; if (!s) return null; const r = document.querySelector(s)?.getBoundingClientRect(); return r ? JSON.stringify({ x: r.x, y: r.y, width: r.width, height: r.height }) : null; })()`)).value;
      const shot = await cmd('browsingContext.captureScreenshot', { context, ...(clip ? { clip: { type: 'box', ...JSON.parse(clip) } } : {}) });

      // PNG → WebP par le canvas de Firefox : pas d'outil d'image à installer.
      const webp = (await ev(`new Promise((ok, ko) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); ok(c.toDataURL('image/webp', 0.86).split(',')[1]); }; i.onerror = ko; i.src = 'data:image/png;base64,${shot.data}'; })`)).value;

      const outDir = path.join(ROOT, 'docs', info.dir, 'captures');
      fs.mkdirSync(outDir, { recursive: true });
      const out = path.join(outDir, `${info.id}-${theme}.webp`);
      fs.writeFileSync(out, Buffer.from(webp, 'base64'));
      console.log(`✓ ${path.relative(ROOT, out)} (${Math.round(fs.statSync(out).size / 1024)} Ko)${logs.length ? `\n  ${logs.slice(0, 5).join('\n  ')}` : ''}`);
    }
  }
} catch (e) {
  failed++;
  console.error(`captures : ${e.message}`);
} finally {
  try { await cmd('session.end'); } catch { /* Firefox déjà fermé */ }
  cleanup();
  fs.rmSync(profile, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
