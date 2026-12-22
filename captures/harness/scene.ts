// Contrat d'une scène de capture : une vue réelle de synco_app, ses données fictives et ses annotations.
import type { Component } from 'vue';

/** Élément à entourer : sélecteur CSS, texte visible (le plus petit élément qui le contient), ou fonction. Une fonction
 *  peut renvoyer plusieurs éléments : le contour entoure alors leur ensemble (une rangée de boutons, des onglets). */
export type Target = string | { text: string; within?: string; tag?: string } | (() => HTMLElement | HTMLElement[] | null);

export interface Annotation {
  /** Numéro affiché dans le rond rouge, repris dans la légende du chapitre. */
  n: number;
  target: Target;
  /** `ring` : contour arrondi autour de l'élément (défaut). `dot` : seul le numéro, posé sur l'élément. */
  shape?: 'ring' | 'dot';
  /** Marge autour de l'élément, en px (défaut 6). */
  pad?: number;
  /** Coin où poser le numéro (défaut `tl`). */
  corner?: 'tl' | 'tr' | 'bl' | 'br';
}

/** `[méthode ]motif` : `GET /api/tasks/[^/]+/lists/me`. Le motif est une expression régulière sur l'URL. */
export type ApiRoute = [string, unknown | ((match: RegExpMatchArray, init?: RequestInit) => unknown)];

export interface Scene {
  /** Nom des fichiers produits : `<id>-light.webp`, `<id>-dark.webp`. */
  id: string;
  /** Dossier du chapitre, relatif à docs/ : les images vont dans `docs/<dir>/captures/`. */
  dir: string;
  /** Vue montée par le routeur, avec le nom et les paramètres de sa vraie route (src/router.ts). */
  route: { name: string; path: string; params: Record<string, string>; query?: Record<string, string>; component: () => Promise<{ default: Component }> };
  /** Autres routes nommées que la vue peut viser par un lien : enregistrées vides, pour que les liens se résolvent. */
  extraRoutes?: string[];
  /** Composants montés à côté de la vue (dock des tâches…). */
  extras?: Array<() => Promise<{ default: Component }>>;
  api?: ApiRoute[];
  /** Taille de la fenêtre, en px CSS (capturée en ×2). */
  viewport?: { width: number; height: number };
  /** Avant le montage : compléter l'organisation fictive (rôles des membres, réglages…). */
  setup?: () => void;
  /** Action avant la capture : ouvrir un menu, un panneau… */
  prepare?: () => Promise<void>;
  /** Sélecteur de la zone à capturer ; toute la fenêtre sinon. */
  clip?: string;
  annotations?: Annotation[];
}

let scene: Scene | null = null;
export const setScene = (s: Scene) => { scene = s; };
export const currentScene = (): Scene => {
  if (!scene) throw new Error('aucune scène chargée');
  return scene;
};
