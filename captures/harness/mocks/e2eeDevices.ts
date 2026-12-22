// Appareils E2EE v4 fictifs, partagés par les simulations partielles de session.ts, runtime.ts et localDevice.ts.
// Une scène les pose avec setCaptureDevices() ; sans elle, les modules réels gardent leur comportement.
import type { CheckedDevice } from '@/assets/e2eeV4/session';

export const captureDevices: { list: CheckedDevice[] | null; localVaultKind: string | null } = { list: null, localVaultKind: null };
export function setCaptureDevices(list: CheckedDevice[], localVaultKind: string | null) {
  captureDevices.list = list;
  captureDevices.localVaultKind = localVaultKind;
}
