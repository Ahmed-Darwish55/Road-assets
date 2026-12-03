// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * Presentation maps: which icon goes with which JSON item, plus shared layout constants.
 */
export default function content(deck: DeckContext) {
  const { ic } = deck;
  const { apps, dataDomains, liveBaseUrl } = deck.data;
  const tiles = (a, cols = 2) =>
    `<div class="tiles" style="grid-template-columns:repeat(${cols},1fr)">${a.map((t) => `<div class="tile pop">${t[3] ? `<span class="ti">${ic(t[3])}</span>` : ""}<b data-n="${t[0]}"${t[2] ? ` data-s="${t[2]}"` : ""}>0</b><span>${t[1]}</span></div>`).join("")}</div>`;
  deck.tiles = tiles;
  const CH_I = ["shield", "antenna", "team", "link", "cloud", "db"];
  deck.CH_I = CH_I;
  const WIN_I = ["cam", "antenna", "road", "bolt", "scale", "building"];
  deck.WIN_I = WIN_I;
  const HUB_I = ["cam", "bars", "vms", "rain", "scale", "road", "tool", "phone", "pin"];
  deck.HUB_I = HUB_I;
  const IG_I = ["cam", "vms", "bars", "rain", "tasks", "chat", "mail", "scale", "building", "route", "map", "pin", "phone"];
  deck.IG_I = IG_I;
  const ST_I = {
    next: "clock",
    done: "checkC",
    prog: "sync",
    add: "plusC",
    hold: "pause",
    late: "alertC",
    swap: "swap",
  };
  const DOM_I = ["road", "tool", "scan", "globe", "shield", "link"];
  deck.DOM_I = DOM_I;
  const TREES = deck.assets.trees;
  deck.TREES = TREES;
  /* a slim scrollbar for pages opened inside the deck, in place of the browser's default */
  const SBAR =
    "::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(128,146,139,.55);border-radius:8px;border:3px solid transparent;background-clip:padding-box}::-webkit-scrollbar-thumb:hover{background:rgba(185,156,22,.75);border:3px solid transparent;background-clip:padding-box}::-webkit-scrollbar-corner{background:transparent}@supports (-moz-appearance:none){*{scrollbar-width:thin;scrollbar-color:rgba(128,146,139,.5) transparent}}";
  deck.SBAR = SBAR;
  const DOM_ID = ["assets", "maintenance", "survey", "external_reference", "safety", "integration"];
  deck.DOM_ID = DOM_ID;
  apps.push(
    ...dataDomains.map((d, k) => ({
      id: "tree-" + DOM_ID[k],
      n: "نموذج البيانات · " + d[0],
      tree: DOM_ID[k],
      hid: 1,
    })),
  );
  const LIFE_I = ["bulb", "pen", "cone", "box", "pulse", "trash"];
  const LOOP_I = ["road", "scan", "gauge", "clip", "cone", "checkC", "history"];
  deck.LOOP_I = LOOP_I;
  const UC_I = ["paint", "km", "signpost", "pave", "crash", "lanes", "barrier", "cone", "bridge", "timer", "gauge"];
  const UX_I = ["lang", "gov", "access", "tag", "devices", "star"];
  deck.UX_I = UX_I;
}
