// Remplace @/assets/utils/sfetch : répond depuis les routes de la scène en cours, sans réseau.
// Une URL inconnue renvoie un tableau vide (200), ce qui suffit aux composants annexes (notifications…).
import { currentScene } from '../scene';

export default async function sfetch(url: string, init?: RequestInit): Promise<Response> {
  const method = (init?.method ?? 'GET').toUpperCase();
  for (const [pattern, handler] of currentScene().api ?? []) {
    const [m, re] = pattern.includes(' ') ? pattern.split(' ', 2) as [string, string] : ['GET', pattern];
    const match = url.match(new RegExp(`^${re}(\\?.*)?$`));
    if (m === method && match) {
      const body = typeof handler === 'function' ? handler(match, init) : handler;
      return new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
  }
  if (method !== 'GET') return new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
  return new Response('[]', { status: 200, headers: { 'Content-Type': 'application/json' } });
}
