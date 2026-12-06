// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * DOM helpers and the tablet fit: equal margin on all four sides.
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
  deck.listen(window, "fullscreenchange", () => fit());
  deck.stageW = 1600;
  deck.onFit = null;
  function fit() {
    /* v125 · the stage is as wide as the tablet: header and road reach its edges, the slide keeps its designed width in the middle with the spare space shared equally on both sides */
    /* v119 · the tablet fills the window, leaving a margin on every side; the 1600×900 stage sits centred inside it and the tablet's own background and road run on to its edges */
    /* v156 · a frame that has no size yet (still hidden or being laid out by its host page) is not measured: fitting waits until it has one */
    if (innerWidth < 80 || innerHeight < 80) return;
    const fs = !!document.fullscreenElement,
      m = Math.round(Math.min(innerWidth * (fs ? 0.03 : 0.05), innerHeight * (fs ? 0.05 : 0.08))),
      W = innerWidth - 2 * m,
      H = innerHeight - 2 * m,
      k = Math.min(H / 900, W / 1600),
      dev = document.getElementById("dev");
    /* the same margin, in pixels, on all four sides; when the window is taller than the stage the bottom road drops to the tablet's edge */
    dev.style.width = W + "px";
    dev.style.height = H + "px";
    stage.style.transform = "scale(" + k + ")";
    document.documentElement.style.setProperty("--sc", k);
    document.documentElement.style.setProperty("--rdy", Math.max(0, (H - 900 * k) / 2 / k) + "px");
    deck.stageW = Math.max(1600, Math.round(W / k));
    stage.style.width = deck.stageW + "px";
    stage.style.marginLeft = -deck.stageW / 2 + "px";
    document.documentElement.style.setProperty("--sx", (deck.stageW - 1600) / 2 + "px");
    if (deck.onFit) deck.onFit();
  }
  deck.listen(window, "resize", fit);
  fit();
  /* v156 · some hosts size the frame without the window ever getting a resize event; watch the size itself as well */
  try {
    new ResizeObserver(() => fit()).observe(document.documentElement);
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
}
