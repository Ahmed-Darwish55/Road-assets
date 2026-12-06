// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * Presentation maps: which icon goes with which JSON item, plus shared layout constants.
 */
export default function content(deck: DeckContext) {
  const { apps, dataDomains, liveBaseUrl } = deck.data;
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
  const PSHOT = {
    "الشاشة الموحّدة للمراقبة": "v41",
    "جدار العمليات: وطني ومناطقي": "v42",
    "الكاميرات واللوحات والتحليل المرئي — لحظيًا": "v43",
    "العدادات المرورية ومصادرها": "v51",
    "محطات الوزن": "v52",
    "الكاميرات واللوحات — لحظي وتحليلي": "v53",
    "مؤشرات تحليلية متقدمة": "v61",
    "إدارة الرصف وغير الرصف": "v62",
    "إدارة الجسور والمنشآت": "v63",
    "محطات الوزن — لحظي وتحليلي": "v52",
    "العرض التنفيذي للشاشة الموحّدة": "v71",
    "العدادات المرورية ضمن نطاق جغرافي": "v73",
  };
  deck.PSHOT = PSHOT;
  const MAPD = deck.assets.map;
  deck.MAPD = MAPD;
  /* real screens of the platform (design file «Presentation Screens»): ar / en overview, then one per persona view */
  const SHOTS = deck.assets.shots;
  deck.SHOTS = SHOTS;
  /* v127 · the platform is geospatial: wherever its node is drawn it carries the Kingdom's map over a globe graticule */
  let gisN = 0;
  const gisIn = (cx, cy, r) => {
    const id = "gisc" + gisN++,
      k = (1.5 * r) / MAPD.w,
      ox = cx - (MAPD.w * k) / 2,
      oy = cy - (MAPD.h * k) / 2,
      R = MAPD.regions.map((d) => `<path d="${d}"/>`).join("");
    /* v133 · the regions are painted twice — a gold outline, then the fill over it — so only the Kingdom's outer edge remains */
    return `<g class="gis" pointer-events="none"><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#${id})">${[0.36, 0.7].map((q) => `<ellipse class="gisg" cx="${cx}" cy="${cy}" rx="${q * r}" ry="${r}"/>`).join("")}<path class="gisg" d="M${cx} ${cy - r}V${cy + r}${[-0.6, -0.3, 0, 0.3, 0.6].map((q) => `M${cx - r} ${cy + q * r}H${cx + r}`).join("")}"/><g transform="translate(${ox} ${oy}) scale(${k})"><g class="giso">${R}</g><g class="gisf">${R}</g></g></g></g>`;
  };
  deck.gisIn = gisIn;
}
