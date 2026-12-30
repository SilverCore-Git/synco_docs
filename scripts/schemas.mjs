#!/usr/bin/env node
// bun run schemas [id…] : schémas dessinés de la doc, pour le site seulement.
//
// Dessine en SVG les schémas de captures/schemas/*.mjs, les photographie dans Firefox (WebDriver BiDi) en thème clair et
// sombre, avec les polices du site, et écrit `docs/<dossier>/captures/<id>-<light|dark>.webp`. Le texte est dans l'image :
// toujours répéter dans la page ce qu'un schéma affirme. Sans dépendance. Une fenêtre s'ouvre, puis se referme.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { pen, THEMES } from '../captures/schemas/dessin.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'captures/schemas');
const FONTS = 'https://fonts.googleapis.com/css2?family=Stack+Sans+Notch:wght@400..700&family=Inter:wght@400..700&display=block';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const all = [];
for (const f of fs.readdirSync(SRC).filter((n) => n !== 'dessin.mjs' && n.endsWith('.mjs'))) all.push(...(await import(pathToFileURL(path.join(SRC, f)).href)).default);
const wanted = process.argv.slice(2);
const unknown = wanted.filter((w) => !all.some((s) => s.id === w));
if (unknown.length) { console.error(`schemas : inconnu ${unknown.join(', ')} (connus : ${all.map((s) => s.id).join(', ')})`); process.exit(1); }

const profile = fs.mkdtempSync(path.join(os.homedir(), '.cache', 'synco-docs-schemas-'));
fs.writeFileSync(path.join(profile, 'user.js'), 'user_pref("media.volume_scale", "0.0");\n');
const port = 9300 + Math.floor(Math.random() * 500);
const ff = spawn('firefox', ['--no-remote', '--profile', profile, `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' });
let failed = 0, ws;
try {
  for (let i = 0; i < 60 && !ws; i++) {
    await sleep(500);
    try { const s = new WebSocket(`ws://127.0.0.1:${port}/session`); await new Promise((ok, ko) => { s.onopen = ok; s.onerror = ko; }); ws = s; } catch { /* Firefox démarre */ }
  }
  if (!ws) throw new Error('Firefox (WebDriver BiDi) injoignable');
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); pending.get(d.id)?.(d); pending.delete(d.id); };
  const cmd = (method, params = {}) => new Promise((ok, ko) => {
    const id = ++seq;
    pending.set(id, (d) => (d.type === 'error' ? ko(new Error(`${method} : ${d.message}`)) : ok(d.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });
  await cmd('session.new', { capabilities: {} });
  const context = (await cmd('browsingContext.getTree')).contexts[0].context;
  const ev = async (expression) => (await cmd('script.evaluate', { expression, target: { context }, awaitPromise: true })).result.value;

  for (const s of all.filter((x) => !wanted.length || wanted.includes(x.id))) for (const [theme, colors] of Object.entries(THEMES)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="${s.height}" viewBox="0 0 640 ${s.height}"><rect width="640" height="${s.height}" fill="${colors.bg}"/>${s.draw(pen(colors)).join('')}</svg>`;
    const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>body{margin:0;font-family:Inter,sans-serif}svg{display:block}.titre{font-family:'Stack Sans Notch',Inter,sans-serif}</style>${svg}`;
    const page = path.join(profile, 'schema.html');
    fs.writeFileSync(page, html);
    await cmd('browsingContext.setViewport', { context, viewport: { width: 640, height: s.height }, devicePixelRatio: 2.5 });
    await cmd('browsingContext.navigate', { context, url: pathToFileURL(page).href, wait: 'complete' });
    // Polices absentes ou texte hors du cadre : échec, plutôt qu'une image fausse.
    const bad = await ev(`document.fonts.ready.then(() => { const f = ['Inter', 'Stack Sans Notch'].filter((n) => ![...document.fonts].some((x) => x.family.replaceAll('"', '') === n && x.status === 'loaded')); const t = [...document.querySelectorAll('text')].filter((e) => { const b = e.getBBox(); return b.x < 24 || b.x + b.width > 616; }).map((e) => e.textContent); return [...f.map((n) => 'police absente : ' + n), ...t.map((x) => 'texte hors cadre : ' + x)].join(' ; '); })`);
    if (bad) { failed++; console.error(`✗ ${s.id} (${theme}) : ${bad}`); continue; }
    const shot = await cmd('browsingContext.captureScreenshot', { context });
    const webp = await ev(`new Promise((ok, ko) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); ok(c.toDataURL('image/webp', 0.92).split(',')[1]); }; i.onerror = ko; i.src = 'data:image/png;base64,${shot.data}'; })`);
    const out = path.join(ROOT, 'docs', s.dir, 'captures', `${s.id}-${theme}.webp`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(webp, 'base64'));
    console.log(`✓ ${path.relative(ROOT, out)} (${Math.round(fs.statSync(out).size / 1024)} Ko)`);
  }
} catch (e) {
  failed++;
  console.error(`schemas : ${e.message}`);
} finally {
  ff.kill();
  await sleep(1500);
  fs.rmSync(profile, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
