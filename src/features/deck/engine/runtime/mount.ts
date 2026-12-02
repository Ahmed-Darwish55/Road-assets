// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * Builds one <section> per slide from the scene registry and the project JSON.
 */
export default function mount(deck: DeckContext) {
  const { $ } = deck;
  const { chapters } = deck.data;
  /* ================= mount ================= */
  const world = $("#world");
  deck.world = world;
  const roadEl = $("#road");
  deck.roadEl = roadEl;
  deck.S.forEach((s, i) => {
    const d = document.createElement("section");
    d.className = "scene" + (i ? "" : " on");
    d.id = "s" + i;
    d.dataset.scene = s.scene;
    d.innerHTML =
      s.raw ||
      `<div class="eyebrow" data-in><span class="chn">0${s.ch + 1} · ${chapters[s.ch]}</span>${s.eyebrow !== chapters[s.ch] ? `<span class="chs">${s.eyebrow}</span>` : ""}</div><h2 data-in>${s.h}</h2><div class="body">${s.html}</div>`;
    world.insertBefore(d, roadEl);
  });
  const N = deck.S.length;
  deck.N = N;
  $("#tot").textContent = N;
}
