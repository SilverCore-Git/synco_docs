import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import VersionBanner from './VersionBanner.vue';
import SiteFooter from './SiteFooter.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  // doc-after : sous chaque page, barre latérale comprise (le pied de page natif de VitePress n'y apparaît pas).
  Layout: () =>
    h(DefaultTheme.Layout, null, { 'layout-top': () => h(VersionBanner), 'doc-after': () => h(SiteFooter) }),
} satisfies Theme;
