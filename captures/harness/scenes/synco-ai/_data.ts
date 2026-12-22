// Configuration Synco AI fictive d'Ondine Énergie : Claude par défaut, Mistral et le modèle local en plus.
import { openedOrg } from '@/assets/var';

export const aiConfig = {
  defaultProvider: 'anthropic',
  reasoningEffort: 'medium',
  providers: {
    anthropic: { enabled: true, modelId: 'claude-sonnet-5-5', models: ['claude-sonnet-5-5', 'claude-haiku-5-5', 'claude-opus-5-5'], hasApiKey: true, acceptedCloud: true },
    mistral: { enabled: true, modelId: 'mistral-large-latest', models: ['mistral-large-latest', 'mistral-small-latest'], hasApiKey: true, acceptedCloud: true },
    local: { enabled: true },
  },
};

/** Pose la configuration Synco AI sur l'organisation ouverte. */
export function setupAi() {
  const org = openedOrg.value as any;
  org.activeModules = { ...org.activeModules, aiConfig };
}
