// Remplace @/composables/useWSocket : une socket sans serveur. Elle garde les écouteurs posés par l'app, pour
// qu'une scène puisse simuler un évènement reçu (`fireSocket('voc:update', …)`). Ce qu'émet l'app est ignoré, sauf
// les évènements auxquels une scène a donné une réponse (`answerSocket('pins:status', …)`), renvoyée à l'accusé.
// Depuis une scène, importer ce fichier-ci : un import de @/composables/useWSocket fait depuis le banc n'est pas
// redirigé et ouvrirait la vraie socket.
import { ref } from 'vue';

const handlers = new Map<string, Set<(...args: any[]) => void>>();
const answers = new Map<string, (payload: unknown) => unknown>();
/** Réponse donnée à l'accusé de réception d'un évènement émis par l'app. */
export function answerSocket(ev: string, answer: (payload: unknown) => unknown) { answers.set(ev, answer); }
const ackOf = (args: any[]) => (typeof args[args.length - 1] === 'function' ? args[args.length - 1] : null);
const inert: any = {
  on(ev: string, fn: (...args: any[]) => void) { (handlers.get(ev) ?? handlers.set(ev, new Set()).get(ev)!).add(fn); return inert; },
  off(ev: string, fn?: (...args: any[]) => void) { if (fn) handlers.get(ev)?.delete(fn); else handlers.delete(ev); return inert; },
  once(ev: string, fn: (...args: any[]) => void) { return inert.on(ev, fn); },
  emit(ev: string, ...args: any[]) { const ack = ackOf(args); const a = answers.get(ev); if (ack && a) setTimeout(() => ack(a(args[0])), 0); return inert; },
  // socket.timeout(ms).emit(ev, payload, (err, res) => …)
  timeout() { return { emit(ev: string, ...args: any[]) { const ack = ackOf(args); const a = answers.get(ev); if (ack && a) setTimeout(() => ack(null, a(args[0])), 0); return inert; } }; },
  connected: true, id: 'capture',
};
const s = ref<any>(inert);

/** Simule un évènement reçu du serveur. */
export function fireSocket(ev: string, ...args: any[]) { for (const fn of handlers.get(ev) ?? []) fn(...args); }

export default async function useWSocket() { return s; }
export const isConnected = ref(true);
export const connectionAttempted = ref(true);
export const disconnectSocket = () => {};
export const waitForSocketConnection = async () => true;
