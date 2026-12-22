// Remplace @/assets/e2eeV4/session en partie : checkDevices renvoie les appareils de la scène (déjà « vérifiés »),
// sans certificats ni clés réels. Le reste du module est le vrai.
export * from '@/assets/e2eeV4/session';
import { checkDevices as realCheckDevices } from '@/assets/e2eeV4/session';
import { captureDevices } from './e2eeDevices';

export const checkDevices: typeof realCheckDevices = async (dev, devices) =>
  captureDevices.list ?? realCheckDevices(dev, devices);
