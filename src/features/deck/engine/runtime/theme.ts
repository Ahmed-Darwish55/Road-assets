// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * Light / dark theme and fullscreen.
 */
export default function theme(deck: DeckContext) {
  const { $, still } = deck;
  deck.setTheme = setTheme;
  const root = document.documentElement;
  deck.theme = "dark";
  try {
    deck.theme = localStorage.getItem(deck.options.themeKey) || "dark";
  } catch (e) {}
  function setTheme(t, ev) {
    const apply = () => {
      deck.theme = t;
      root.dataset.theme = t;
      try {
        localStorage.setItem(deck.options.themeKey, t);
      } catch (e) {}
    };
    if (still || !document.startViewTransition || !ev) {
      apply();
      return;
    }
    const r = $("#th").getBoundingClientRect(),
      x = r.left + r.width / 2,
      y = r.top + r.height / 2,
      R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const dark = t === "dark",
      small = `circle(0 at ${x}px ${y}px)`,
      big = `circle(${R}px at ${x}px ${y}px)`;
    root.classList.toggle("to-dark", dark);
    const vt = document.startViewTransition(apply);
    vt.ready
      .then(() =>
        root.animate(
          {
            clipPath: dark ? [big, small] : [small, big],
          },
          {
            duration: 750,
            easing: "cubic-bezier(.4,0,.2,1)",
            fill: "both",
            pseudoElement: dark ? "::view-transition-old(root)" : "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {});
    vt.finished.finally(() => root.classList.remove("to-dark"));
  }
  setTheme(deck.theme);
  $("#th").addEventListener("click", (e) => setTheme(deck.theme === "dark" ? "light" : "dark", e));
  $("#fs").addEventListener("click", () => {
    try {
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
    } catch (e) {}
  });
}
