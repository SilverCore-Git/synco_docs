// Remplace src/assets/keycloak.ts : personne n'est réellement connecté pendant les captures.
import { me } from '../fixtures';

export const keycloak: any = { authenticated: true, subject: me.id, userInfo: { sub: me.id }, token: 'capture', updateToken: async () => true };
export const initKC = async () => true;
export const reauthenticateForAction = async () => true;
export const setupTokenRefresh = () => {};
export const onTokenRefresh = () => () => {};
export const isTauriPlatform = () => false;
export const loginWithSystemBrowser = async () => {};
export const logoutEverywhere = async () => {};
export default keycloak;
