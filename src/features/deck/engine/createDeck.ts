import gsap from "gsap";
import content from "./core/content";
import dom from "./core/dom";
import gis from "./core/gis";
import icons from "./core/icons";
import shots from "./core/shots";
import apps from "./runtime/apps";
import boot from "./runtime/boot";
import counter from "./runtime/counter";
import island from "./runtime/island";
import mount from "./runtime/mount";
import navigation from "./runtime/navigation";
import permit from "./runtime/permit";
import rail from "./runtime/rail";
import theme from "./runtime/theme";
import type { DeckContext, DeckDefinition, DeckInstance } from "./types";

/** Run before the scenes: helpers, icons, shared maps. */
const CORE = [dom, icons, content, shots, gis];
/** Run after the slides are known. Order matters: each module may use what the ones before it published. */
const RUNTIME = [mount, island, navigation, theme, permit, apps, counter, rail, boot];

/**
 * Starts a deck inside `host`, which must already contain the player shell rendered by <Deck/>.
 * Returns a handle; `destroy()` leaves `host` as it was found.
 */
export function createDeck(host: HTMLElement, definition: DeckDefinition): DeckInstance {
  const cleanups: (() => void)[] = [];
  const timeouts = new Set<number>();
  const intervals = new Set<number>();
  let dead = false;

  // What React rendered. Anything the engine adds later is removed on destroy.
  const shell = new Set(host.querySelectorAll("*"));
  const root = document.documentElement;
  const themeBefore = root.dataset.theme;

  const deck: DeckContext = {
    // A private copy: modules extend these lists (e.g. data-model trees are added to `apps`).
    data: structuredClone({ ...definition.file.content, slides: definition.file.slides }),
    assets: definition.assets,
    options: definition.file.options,
    listen(target, type, handler, options) {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    },
    setTimeout(handler, ms, ...args) {
      const id = window.setTimeout(() => { timeouts.delete(id); if (!dead) handler(...args); }, ms);
      timeouts.add(id);
      return id;
    },
    setInterval(handler, ms, ...args) {
      const id = window.setInterval(() => { if (!dead) handler(...args); }, ms);
      intervals.add(id);
      return id;
    },
    requestAnimationFrame: (callback) => window.requestAnimationFrame((time) => { if (!dead) callback(time); }),
    onDestroy: (cleanup) => void cleanups.push(cleanup),
  };

  CORE.forEach((module) => module(deck));

  // Every scene is built once, in library order, because scenes may share geometry (the agenda's stations are
  // reused by the zoom between chapters). The JSON then picks and orders the ones this deck shows.
  const built = new Map(definition.scenes.map(([id, factory]) => [id, factory(deck)] as const));
  deck.S = deck.data.slides.map((slide) => {
    const scene = built.get(slide.scene);
    if (!scene) throw new Error(`deck.json lists the scene "${slide.scene}", which is not in the scene library`);
    return { ...scene, scene: slide.scene, ch: slide.chapter, eyebrow: slide.eyebrow, h: slide.title };
  });

  RUNTIME.forEach((module) => module(deck));

  return {
    count: deck.S.length,
    get overlayOpen() { return !!(deck.live || deck.modal || host.querySelector(".shotbox")); },
    go: (index) => deck.go(index),
    next: () => deck.go(deck.cur + 1),
    prev: () => deck.go(deck.cur - 1),
    destroy() {
      if (dead) return;
      dead = true;
      timeouts.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
      cleanups.forEach((cleanup) => cleanup());
      gsap.globalTimeline.getChildren(true, true, true).forEach((tween) => tween.kill());
      host.querySelectorAll("*").forEach((node) => { if (!shell.has(node)) node.remove(); });
      if (themeBefore === undefined) delete root.dataset.theme; else root.dataset.theme = themeBefore;
      root.style.removeProperty("--sc");
      root.style.removeProperty("--rdy");
      root.classList.remove("to-dark");
    },
  };
}
