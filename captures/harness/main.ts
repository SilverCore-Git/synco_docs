// Point d'entrée du banc de capture : monte la vue réelle d'une scène avec ses données fictives.
// URL : index.html?scene=<dossier>/<id>&theme=light|dark&annotate=1
import '@/style.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'floating-vue/dist/style.css';
import { createApp, h, defineAsyncComponent, nextTick } from 'vue';
import { createRouter, createMemoryHistory, RouterView } from 'vue-router';
import FloatingVue from 'floating-vue';
import { user, openedOrg, organizations, isLoaded } from '@/assets/var';
import { me, org } from './fixtures';
import { setScene, type Scene } from './scene';
import { drawAnnotations } from './annotate';

const scenes = import.meta.glob<{ default: Scene }>('./scenes/**/*.ts');
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function boot() {
  const q = new URLSearchParams(location.search);
  const name = q.get('scene');
  const loader = scenes[`./scenes/${name}.ts`];
  if (!loader) throw new Error(`scène inconnue « ${name} » (${Object.keys(scenes).join(', ')})`);
  const scene = (await loader()).default;
  setScene(scene);
  (window as any).__scene = { id: scene.id, dir: scene.dir, viewport: scene.viewport ?? null };

  const theme = q.get('theme') === 'light' ? 'light' : 'dark';
  document.body.className = theme;
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.clear();
    // Posé par keycloak.ts à la connexion : certaines vues y lisent l'utilisateur courant (TaskTagPicker…).
    localStorage.setItem('userId', me.id);
  } catch { /* sans stockage : filtres par défaut */ }

  user.value = me as any;
  openedOrg.value = org as any;
  organizations.value = [org];
  isLoaded.value = true;
  scene.setup?.();

  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: scene.route.path, name: scene.route.name, component: scene.route.component },
      ...(scene.extraRoutes ?? []).filter((n) => n !== scene.route.name)
        .map((name) => ({ path: `/__route/${name}`, name, component: { render: () => null } })),
    ],
  });
  await router.push({ name: scene.route.name, params: scene.route.params, query: scene.route.query });

  const extras = (scene.extras ?? []).map((load) => defineAsyncComponent(() => load().then((m) => m.default)));
  const app = createApp({
    render: () => h('div', { class: 'h-screen w-screen flex overflow-hidden bg-(--bg) text-(--text)' }, [
      h('div', { id: 'capture-view', class: 'flex-1 min-w-0 h-full flex' }, [h(RouterView)]),
      ...extras.map((c) => h(c)),
    ]),
  });
  app.config.globalProperties.$p = (n: unknown) => n;
  app.use(router);
  app.use(FloatingVue);
  app.mount('#app');

  await router.isReady();
  await sleep(1200); // requêtes simulées, transitions d'entrée
  // Le réglage « theme » de l'app (useTheme : Excalidraw, aperçus…) suit le thème de la capture. Posé après le
  // chargement des réglages, qui l'aurait remplacé.
  const { default: useSettingsItem } = await import('@/composables/useSettingsItem');
  useSettingsItem('theme', 'dark').Item.value = theme;
  await document.fonts.ready;
  if (scene.prepare) await scene.prepare();
  await nextTick();
  await sleep(400);
  if (q.get('annotate') !== '0' && scene.annotations?.length) drawAnnotations(scene.annotations);
  (window as any).__clip = scene.clip ?? null;
  (window as any).__ready = true;
}

boot().catch((e) => {
  console.error('[capture]', e);
  (window as any).__error = String(e?.message ?? e);
  (window as any).__ready = true;
});
