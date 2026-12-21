// Remplace @/composables/useWSocket : une socket inerte (aucun serveur pendant les captures).
import { ref } from 'vue';

const inert = { on() { return inert; }, off() { return inert; }, once() { return inert; }, emit() { return inert; }, connected: true, id: 'capture' };
const s = ref<any>(inert);

export default async function useWSocket() { return s; }
export const isConnected = ref(true);
export const connectionAttempted = ref(true);
export const disconnectSocket = () => {};
export const waitForSocketConnection = async () => true;
