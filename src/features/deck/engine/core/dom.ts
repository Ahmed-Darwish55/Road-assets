// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * DOM helpers and the tablet fit: equal margin on all four sides, and a stage that spreads with it.
 */
export default function dom(deck: DeckContext) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  deck.still = still;
  const $ = (s, r = document) => r.querySelector(s);
  deck.$ = $;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  deck.$$ = $$;
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a = {}, p) => {
    const e = document.createElementNS(NS, n);
    for (const k in a) e.setAttribute(k, a[k]);
    p && p.appendChild(e);
    return e;
  };
  deck.el = el;
  const stage = $("#stage");
  deck.stage = stage;
  /* the stage is a tablet screen: leave room around it for the bezel */
  deck.stageW = 1600;
  /* whatever depends on the stage's width registers here instead of measuring once (the road, the agenda map…).
     Register once — from a scene factory, not from `on()`, which runs again on every visit — and let the hook
     itself step aside while its slide is not on screen. */
  const hooks = new Set();
  deck.onFit = (cb) => {
    hooks.add(cb);
    return cb;
  };
  deck.offFit = (cb) => void hooks.delete(cb);
  deck.fit = fit;
  function fit() {
    /* v125 · the stage is as wide as the tablet: header and road reach its edges, the slide keeps its designed width
       in the middle with the spare space shared equally on both sides */
    /* v119 · the tablet fills the window, leaving a margin on every side; the 1600×900 stage sits centred inside it and the tablet's own background and road run on to its edges */
    /* v156 · a frame that has no size yet (still hidden or being laid out by its host page) is not measured: fitting waits until it has one */
    if (innerWidth < 80 || innerHeight < 80) return;
    const fs = !!document.fullscreenElement,
      m = Math.round(Math.min(innerWidth * (fs ? 0.03 : 0.05), innerHeight * (fs ? 0.05 : 0.08))),
      W = innerWidth - 2 * m,
      H = innerHeight - 2 * m,
      k = Math.min(H / 900, W / 1600),
      dev = document.getElementById("dev");
    if (!dev) return;
    /* the same margin, in pixels, on all four sides; when the window is taller than the stage the bottom road drops to the tablet's edge */
    dev.style.width = W + "px";
    dev.style.height = H + "px";
    stage.style.transform = "scale(" + k + ")";
    document.documentElement.style.setProperty("--sc", k);
    document.documentElement.style.setProperty("--rdy", Math.max(0, (H - 900 * k) / 2 / k) + "px");
    /* v126 · the slide itself spreads: its box follows the stage width, so --sx is the spare space on one side */
    const stageW = Math.max(1600, Math.round(W / k));
    deck.stageW = stageW;
    stage.style.width = stageW + "px";
    stage.style.marginLeft = -stageW / 2 + "px";
    document.documentElement.style.setProperty("--sx", (stageW - 1600) / 2 + "px");
    // one hook that throws must not stop the rest of the layout from catching up
    hooks.forEach((cb) => {
      try {
        cb(stageW);
      } catch (e) {}
    });
  }
  deck.listen(window, "fullscreenchange", () => fit());
  deck.listen(window, "resize", fit);
  /* v156 · some hosts size the frame without the window ever getting a resize event; watch the size itself as well */
  try {
    const ro = new ResizeObserver(() => fit());
    ro.observe(document.documentElement);
    deck.onDestroy(() => ro.disconnect());
  } catch (e) {}
  ["load", "pageshow", "orientationchange"].forEach((e) => deck.listen(window, e, fit));
  deck.listen(document, "visibilitychange", fit);
  {
    let w = innerWidth,
      h = innerHeight;
    deck.setInterval(() => {
      if (innerWidth !== w || innerHeight !== h) {
        w = innerWidth;
        h = innerHeight;
        fit();
      }
    }, 400);
  }
  fit();
  deck.onDestroy(() => {
    stage.style.removeProperty("width");
    stage.style.removeProperty("margin-left");
    stage.style.removeProperty("transform");
    document.documentElement.style.removeProperty("--sx");
  });
}
