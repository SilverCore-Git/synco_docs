<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';

// Mentions légales et confidentialité : celles du site vitrine (synco_www), communes à tout Synco.
const { theme } = useData();
const year = computed(() => (theme.value as { synco?: { year?: number } }).synco?.year ?? '');
const links = [
  { text: 'Mentions légales', href: 'https://www.synco.one/mentions-legales' },
  { text: 'Confidentialité', href: 'https://www.synco.one/confidentialite' },
  { text: 'synco.one', href: 'https://www.synco.one' },
];
</script>

<template>
  <footer class="synco-footer">
    <span>© {{ year }} Silvercore</span>
    <a v-for="link in links" :key="link.href" :href="link.href" target="_self">{{ link.text }}</a>
  </footer>
</template>
