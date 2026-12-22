// Remplace @/assets/e2eeV4/runtime en partie : un contexte d'appareil sans coffre ni API réels, quand une scène a posé
// ses appareils (setCaptureDevices). Le reste du module est le vrai.
export * from '@/assets/e2eeV4/runtime';
import { deviceContext as realDeviceContext, enrollmentVaults as realEnrollmentVaults } from '@/assets/e2eeV4/runtime';
import { captureDevices } from './e2eeDevices';
import { me } from '../fixtures';

export const deviceContext: typeof realDeviceContext = async () => {
  if (!captureDevices.list) return realDeviceContext();
  return {
    userId: me.id, store: { get: async () => undefined, set: async () => {}, delete: async () => {} },
    vaultFor: () => undefined, trust: {},
    api: { getRecovery: async () => ({ id: 'recovery' }), listDevices: async () => captureDevices.list },
    fetchSealed: async () => ({}),
  } as any;
};
export const enrollmentVaults: typeof realEnrollmentVaults = async () => (captureDevices.list ? [] : realEnrollmentVaults());
