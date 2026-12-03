/**
 * The typed boundary of the deck engine.
 *
 * A deck is described by data, not by code:
 *   project JSON (deck.json)  →  which scenes, in which order, under which chapter, with which texts and figures
 *   scene library (scenes/)   →  how each scene is drawn and animated
 *   engine (engine/)          →  the player: navigation, notch, counter, rail, theme
 *
 * The engine is imperative (GSAP timelines over real DOM) and is mounted by <Deck/> the way a map or a canvas is.
 */

/** One slide in deck.json: `scene` names a module in the scene library. */
export interface SlideMeta {
  scene: string;
  /** Index into `content.chapters` — the station this slide belongs to. */
  chapter: number;
  /** Small line above the title. Omitted on `bare` slides. */
  eyebrow?: string;
  /** Title; may contain <em> for the gold part. */
  title?: string;
  /** A full-bleed slide that draws its own title (intro, cover, finale). */
  bare?: boolean;
}

export interface DeckBrand { authority: string; platform: string; product: string }
export interface DeckOptions {
  /** true: live systems open inside the tablet · false: they open in a new tab (for hosts that forbid framing). */
  embedApps: boolean;
  /** localStorage key that remembers light / dark. */
  themeKey: string;
}

/** deck.json as written on disk. */
export interface DeckFile {
  id: string;
  options: DeckOptions;
  brand: DeckBrand;
  /** Labels of the player's own controls. */
  ui: Record<string, string>;
  slides: SlideMeta[];
  /** Everything the scenes show: lists, figures, names. Each scene's header says which keys it reads. */
  content: { chapters: string[] } & Record<string, unknown>;
}

/** Files too large or too binary for JSON. */
export interface DeckAssets {
  permitImage: string;
  /** Real screens of the product, by language code. */
  shots: Record<string, string>;
  /** Simplified map geometry used by the network and AI scenes. */
  map: unknown;
  /** Data-model trees, one self-contained HTML document per domain id. */
  trees: Record<string, string>;
}

/** What a scene gives back to the engine. */
export interface SceneDef {
  /** Body placed under the standard eyebrow + title. */
  html?: string;
  /** Full markup of a `bare` slide. */
  raw?: string;
  /** Builds the slide's timeline. Called every time the slide is entered. */
  on?: (tl: gsap.core.Timeline, sc: HTMLElement) => void;
}
export type SceneFactory = (deck: DeckContext) => SceneDef;

/**
 * The object every engine module and scene receives.
 * Modules publish what others need on it (`deck.go`, `deck.ic`, `deck.theme`…), so nothing lives in module scope
 * and a deck can be mounted, destroyed and mounted again.
 */
export interface DeckContext {
  data: DeckFile["content"] & { slides: SlideMeta[] };
  assets: DeckAssets;
  options: DeckOptions;
  /** addEventListener on window / document that is removed when the deck is destroyed. */
  listen(target: Window | Document, type: string, handler: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
  /** Timers that never fire after the deck is destroyed. */
  setTimeout(handler: (...args: unknown[]) => void, ms?: number, ...args: unknown[]): number;
  setInterval(handler: (...args: unknown[]) => void, ms?: number, ...args: unknown[]): number;
  requestAnimationFrame(callback: FrameRequestCallback): number;
  onDestroy(cleanup: () => void): void;
  // Published by the ported modules; typed loosely until they are typed one by one.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [published: string]: any;
}

export interface DeckDefinition {
  file: DeckFile;
  assets: DeckAssets;
  /** Scene library in dependency order; a deck uses the ones its JSON lists. */
  scenes: readonly (readonly [id: string, factory: SceneFactory])[];
}

export interface DeckInstance {
  readonly count: number;
  go(index: number): void;
  next(): void;
  prev(): void;
  destroy(): void;
}
