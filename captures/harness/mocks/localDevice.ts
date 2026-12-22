// Remplace @/assets/deviceVault/localDevice en partie : l'enregistrement local de cet appareil (son verrou) vient de
// la scène quand elle en pose un. Le reste du module est le vrai.
export * from '@/assets/deviceVault/localDevice';
import { getLocalDevice as realGetLocalDevice } from '@/assets/deviceVault/localDevice';
import { captureDevices } from './e2eeDevices';

export const getLocalDevice: typeof realGetLocalDevice = ((store: any, userId: string) =>
  captureDevices.localVaultKind ? Promise.resolve({ vaultKind: captureDevices.localVaultKind, deviceId: 'd-firefox' } as any) : realGetLocalDevice(store, userId)) as any;
