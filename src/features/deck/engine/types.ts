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

export interface DeckBrand { authority: string; platform: string; product: string; /** where the product name in the header links to (the platform itself), if anywhere */ href?: string }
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
  /** Simplified map geometry used by the network, AI and GIS-node drawings. */
  map: unknown;
  /** Data-model trees, one self-contained HTML document per domain id, each loaded only when it is opened. */
  trees: Record<string, () => Promise<string>>;
  /**
   * Real screens of the platform, by key → URL (assets/shots/<key>.jpg).
   * Keys come in theme pairs: `v41` is the dark shot and `v41L` its light twin, while `ar` / `en`
   * are the light shots and `arD` / `enD` their dark twins. `deck.SK` resolves a key to its pair.
   */
  shots: Record<string, string>;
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
  /**
   * What the shared modules publish. Typed loosely (the ported insides still carry `// @ts-nocheck`),
   * so this list is the contract a scene can rely on:
   *
   * engine/core/dom
   *   `still`                       prefers-reduced-motion
   *   `$(sel, root?)` `$$(sel, root?)` `el(name, attrs?, parent?)`   query / create (SVG namespace)
   *   `stage`                       the #stage element
   *   `stageW`                      the stage's width in design units — 1600 on a 16:9 screen, more on a
   *                                 wider one (v125/v126). Read it, never cache it across a resize.
   *   `fit()`                       re-measures the tablet
   *   `onFit(cb)` `offFit(cb)`      runs `cb(stageW)` after every fit; use it for geometry that depends on
   *                                 `stageW`. Register once, from the scene factory — never from `on()`, which
   *                                 runs again on every visit — and have the hook step aside when its slide
   *                                 is not on screen.
   *
   * engine/core/icons
   *   `I` `ic(k, colour?, width?, class?)` `AIC(k, x, y, colour, scale?, width?)`
   *   `sign` `signK(k)` `hb(k, text)` `chipI(k, text, class?)` `ill(k)` `flow(rows)` `tiles(rows, cols?)`
   *
   * engine/core/content
   *   `CH_I` `WIN_I` `HUB_I` `IG_I` `DOM_I` `ST_I` `LIFE_I` `LOOP_I` `UC_I` `UX_I`   icon per JSON row
   *   `DOM_ID` `TREES` `SBAR`
   *
   * engine/core/shots — the real screens of the platform (v130/v137/v139/v158/v166/v176)
   *   `SHOTS`                       key → image URL (deck.assets.shots)
   *   `SK(key)`                     → [darkKey, lightKey]
   *   `shotImg(key, class?)`        both twins as <img class="tdk"> + <img class="tlt">; CSS shows the right one
   *   `shotNow(key)`                the URL for the theme on screen right now
   *   `glassOpen(key, fromEl?)`     opens the picture full size, springing out of `fromEl`
   *   `glassShut()` `glassKill()`   close with the reverse spring · remove at once (used when a slide leaves)
   *
   * engine/core/gis — the platform is geospatial (v127/v140)
   *   `gisIn(cx, cy, r, kind?)`     the glyph inside a node's disc: 'map' | 'layers' | 'geom' | 'locate' | 'contour'
   *   `gisTx(cx, cy, r)`            «المنصة الموحّدة» under the glyph
   *
   * engine/runtime
   *   `S` `N` `cur` `busy` `first` `X(i)` `go(i)` `enter(i)` `mark(i)` `loop(target, vars)`
   *   `world` `roadEl` `theme` `setTheme(t, ev?)` `island(open, flash?)` `openApp(id, origin?)` `closeApp()`
   *   `openPermit()` `closePermit()` `live` `modal`
   */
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
  /** true while a live app, the permit or an enlarged picture is open — the engine's own Escape handles those. */
  readonly overlayOpen: boolean;
  go(index: number): void;
  next(): void;
  prev(): void;
  destroy(): void;
}
