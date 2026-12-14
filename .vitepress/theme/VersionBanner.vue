<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';

// Valeurs injectées au build (config.mts ← DOCS_CHANNEL, DOCS_VERSION, DOCS_APP_VERSION).
const { theme } = useData();
const info = computed(() => (theme.value as { synco?: { channel: string; docsVersion: string; appVersion: string } }).synco);
const isNext = computed(() => info.value?.channel === 'next');

const label = computed(() => {
  const s = info.value;
  if (!s) return 'Documentation de Synco';
  if (s.channel === 'next') return `Aperçu${s.docsVersion ? ` (doc ${s.docsVersion}+)` : ''} : en avance sur l’app publiée`;
  if (s.appVersion && s.docsVersion) return `Documentation de Synco ${s.appVersion} (doc ${s.docsVersion})`;
  if (s.docsVersion) return `Documentation ${s.docsVersion}`;
  return 'Documentation de Synco (build local)';
});
</script>

<template>
  <div class="synco-banner" :class="{ 'is-next': isNext }" role="note">
    <span class="synco-banner__text">{{ label }}</span>
    <!-- Les deux versions sont deux sites distincts (/ et /next/) : target="_self" force un vrai chargement de page
         au lieu de la navigation interne de VitePress, qui chercherait la page dans le site courant. -->
    <a v-if="isNext" class="synco-banner__link" href="/" target="_self">Voir la doc de l’app publiée</a>
    <a v-else class="synco-banner__link" href="/next/" target="_self">Voir l’aperçu de la prochaine version</a>
  </div>
</template>
