// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * Light / dark theme and fullscreen.
 */
export default function theme(deck: DeckContext) {
  const { $, setTheme } = deck;
  setTheme(deck.theme);
  $("#th").addEventListener("click", (e) => setTheme(deck.theme === "dark" ? "light" : "dark", e));
  $("#fs").addEventListener("click", () => {
    try {
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
    } catch (e) {}
  });
  /* ================= permit modal ================= */
  const PIMG = deck.assets.permitImage;
  deck.PIMG = PIMG;
  $("#permit .sheet").innerHTML =
    '<img alt="ترخيص مؤقت لعبور شاحنة" src="' + PIMG + '" style="display:block;width:100%;height:100%;object-fit:contain;background:#fff">';
  $("#permit .cap").textContent = "ترخيص مؤقت لعبور شاحنة";
  deck.modal = false;
  const mEl = $("#permit");
  deck.mEl = mEl;
}
