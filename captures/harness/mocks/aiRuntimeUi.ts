// Remplace @/services/aiRuntimeUi en partie : tout le module réel, sauf loadRuntimeAdminView, qui vérifierait le
// certificat signé d'un vrai runtime. Le runtime fictif d'Ondine Énergie est en ligne, sa clé déjà épinglée.
// (Un import depuis le banc n'est pas redirigé vers ce fichier : on obtient bien le module de l'app.)
export * from '@/services/aiRuntimeUi';
import type { RuntimeAdminView } from '@/services/aiRuntimeUi';

export async function loadRuntimeAdminView(): Promise<RuntimeAdminView> {
  return {
    runtime: {
      runtimeId: 'rt-ondine', url: 'https://runtime.exemple.invalid', online: true, lastSeenAt: new Date().toISOString(),
      softwareVersion: '1.4.0', signerId: 'u-karim', fingerprint: 'B7C2 19AF 4E0D 83A1', pinState: 'match',
    },
    policy: { enabled: true, maxDelegationDays: 7, toolPolicy: {} },
    problem: null,
  };
}
