// Remplace @/composables/useWSocket : une socket sans serveur. Elle garde les écouteurs posés par l'app, pour
// qu'une scène puisse simuler un évènement reçu (`fireSocket('voc:update', …)`) ; ce qu'émet l'app est ignoré.
import { ref } from 'vue';

const handlers = new Map<string, Set<(...args: any[]) => void>>();
const inert: any = {
  on(ev: string, fn: (...args: any[]) => void) { (handlers.get(ev) ?? handlers.set(ev, new Set()).get(ev)!).add(fn); return inert; },
  off(ev: string, fn?: (...args: any[]) => void) { if (fn) handlers.get(ev)?.delete(fn); else handlers.delete(ev); return inert; },
  once(ev: string, fn: (...args: any[]) => void) { return inert.on(ev, fn); },
  emit() { return inert; },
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
