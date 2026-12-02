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
  function fit() {
    /* v119 · the tablet fills the window, leaving a margin on every side; the 1600×900 stage sits centred inside it and the tablet's own background and road run on to its edges */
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
  }
  deck.listen(window, "resize", fit);
  fit();
}
