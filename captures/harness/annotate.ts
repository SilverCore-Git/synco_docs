// Dessine les annotations d'une scène : contours rouges et ronds numérotés, par-dessus la vue réelle.
// Accrochées aux éléments du DOM, elles suivent la mise en page quand l'interface change.
import type { Annotation, Target } from './scene';

const RED = '#ef4444';

export function findTarget(t: Target): HTMLElement | HTMLElement[] {
  if (typeof t === 'function') {
    const el = t();
    if (!el || (Array.isArray(el) && el.length === 0)) throw new Error(`annotation : la fonction cible ne trouve rien (${t.toString().slice(0, 80)})`);
    return el;
  }
  if (typeof t === 'string') {
    const el = document.querySelector<HTMLElement>(t);
    if (!el) throw new Error(`annotation : sélecteur introuvable « ${t} »`);
    return el;
  }
  const root = t.within ? document.querySelector(t.within) : document.body;
  if (!root) throw new Error(`annotation : conteneur introuvable « ${t.within} »`);
  const candidates = [...root.querySelectorAll<HTMLElement>(t.tag ?? '*')]
    .filter((el) => el.offsetParent !== null && el.textContent?.replace(/\s+/g, ' ').trim().includes(t.text));
  // Le plus profond : celui dont aucun descendant candidat ne contient aussi le texte.
  const el = candidates.find((c) => !candidates.some((o) => o !== c && c.contains(o)));
  if (!el) throw new Error(`annotation : texte introuvable « ${t.text} »`);
  return el;
}

export function drawAnnotations(list: Annotation[]): void {
  const layer = document.createElement('div');
  layer.id = 'capture-annotations';
  Object.assign(layer.style, { position: 'fixed', inset: '0', pointerEvents: 'none', zIndex: '2147483647' });
  for (const a of list) {
    const found = findTarget(a.target);
    // Plusieurs éléments : le rectangle qui les contient tous.
    const r = (Array.isArray(found) ? found : [found]).map((e) => e.getBoundingClientRect()).reduce((u, b) => ({
      left: Math.min(u.left, b.left), top: Math.min(u.top, b.top), right: Math.max(u.right, b.right), bottom: Math.max(u.bottom, b.bottom),
    }));
    const pad = a.pad ?? 6;
    // Le contour reste dans la fenêtre : un élément collé au bord n'est pas coupé.
    const edge = 4;
    const left = Math.max(edge, r.left - pad);
    const top = Math.max(edge, r.top - pad);
    const right = Math.min(innerWidth - edge, r.right + pad);
    const bottom = Math.min(innerHeight - edge, r.bottom + pad);
    const box = { left, top, width: right - left, height: bottom - top };
    if ((a.shape ?? 'ring') === 'ring') {
      const ring = document.createElement('div');
      // Pilule pour un bouton, rectangle arrondi pour une carte : jamais d'ellipse qui mord sur le contenu.
      const radius = box.height <= 64 ? box.height / 2 : 16;
      Object.assign(ring.style, {
        position: 'absolute', left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px`,
        border: `3px solid ${RED}`, borderRadius: `${radius}px`,
        boxShadow: '0 0 0 3px rgba(239,68,68,0.25)',
      });
      layer.append(ring);
    }
    const corner = a.corner ?? 'tl';
    const size = 26;
    const clamp = (v: number, max: number) => Math.min(Math.max(v, size / 2 + edge), max - size / 2 - edge);
    const cx = clamp((a.shape === 'dot') ? box.left + box.width / 2 : (corner.endsWith('l') ? box.left : box.left + box.width), innerWidth);
    const cy = clamp((a.shape === 'dot') ? box.top + box.height / 2 : (corner.startsWith('t') ? box.top : box.top + box.height), innerHeight);
    const badge = document.createElement('div');
    badge.textContent = String(a.n);
    Object.assign(badge.style, {
      position: 'absolute', left: `${cx - size / 2}px`, top: `${cy - size / 2}px`, width: `${size}px`, height: `${size}px`,
      borderRadius: '50%', background: RED, color: '#fff', font: '700 14px/26px system-ui, sans-serif', textAlign: 'center',
      boxShadow: '0 2px 6px rgba(0,0,0,0.35), 0 0 0 2px #fff',
    });
    layer.append(badge);
  }
  document.body.append(layer);
}
