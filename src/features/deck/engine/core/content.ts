// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * Presentation maps: which icon goes with which JSON item, plus shared layout constants.
 */
export default function content(deck: DeckContext) {
  const { apps, dataDomains, liveBaseUrl } = deck.data;
  const CH_I = ["shield", "antenna", "team", "link", "cloud", "db"];
  deck.CH_I = CH_I;
  const WIN_I = ["cam", "antenna", "bolt", "scale", "building", "cop", "shield", "id"];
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
  /* v137 · every screen comes in both themes and follows the deck's theme. Keys: v41… are dark with a light twin v41L…; ar / en are light with dark twins arD / enD */
  const SK = (k) => (k === "ar" || k === "en" ? [k + "D", k] : [k, k + "L"]);
  const shotImg = (k, cls = "") =>
    `<img class="tdk ${cls}" src="${SHOTS[SK(k)[0]]}" alt="" draggable="false"><img class="tlt ${cls}" src="${SHOTS[SK(k)[1]]}" alt="" draggable="false">`;
  deck.shotImg = shotImg;
  const shotNow = (k) => SHOTS[SK(k)[document.documentElement.dataset.theme === "light" ? 1 : 0]];
  deck.shotNow = shotNow;
  /* v127 · the platform is geospatial: wherever its node is drawn it carries the Kingdom's map over a globe graticule */
  let gisN = 0;
  /* v140 · every slide that names the platform says "GIS" its own way. A glyph sits in the upper part of the disc and the name below it —
   they never share space.  layers: sources stacked into one map · map: the Kingdom with live points · geom: point, line and polygon,
   the three shapes all spatial data is made of · locate: a position fixed on a coordinate grid · contour: terrain lines spreading outward */
  const gisIn = (cx, cy, r, kind = "map") => {
    const id = "gisc" + gisN++,
      gy = cy - r * 0.4,
      u = r / 100,
      P = (x, y) => `${(cx + x * u).toFixed(1)} ${(gy + y * u).toFixed(1)}`;
    let g = "";
    if (kind === "layers")
      g =
        [26, 4, -18]
          .map((o, k) => `<path class="${k == 2 ? "gs-top" : "gs-ly"}" d="M${P(0, o - 17)}L${P(52, o)}L${P(0, o + 17)}L${P(-52, o)}Z"/>`)
          .join("") +
        `<path class="gs-ln" d="M${P(-52, -18)}V${(gy + 26 * u).toFixed(1)}M${P(52, -18)}V${(gy + 26 * u).toFixed(1)}"/><path class="gs-rt" d="M${P(-26, -20)}L${P(-4, -13)}L${P(10, -22)}L${P(28, -16)}"/><circle class="gs-pt" cx="${cx + 10 * u}" cy="${gy - 22 * u}" r="${3.4 * u + 1}"/>`;
    else if (kind === "map") {
      const k = (84 * u) / MAPD.w,
        R = MAPD.regions.map((d) => `<path d="${d}"/>`).join(""),
        C = MAPD.cities;
      g = `<g transform="translate(${cx - (MAPD.w * k) / 2} ${gy - (MAPD.h * k) / 2}) scale(${k})"><g class="gs-mo">${R}</g><g class="gs-mf">${R}</g>${["الرياض", "جدة", "الدمام", "تبوك", "أبها"].map((n, q) => `<circle class="gs-pt${q ? "" : " gs-pulse"}" cx="${C[n][0]}" cy="${C[n][1]}" r="${((q ? 2.6 : 3.6) / k) * u + 1 / k}"/>`).join("")}</g>`;
    } else if (kind === "geom")
      g = `<path class="gs-pg" d="M${P(-50, 6)}L${P(-34, -26)}L${P(-4, -30)}L${P(4, 2)}L${P(-22, 24)}Z"/><path class="gs-rt" d="M${P(8, 22)}L${P(24, -6)}L${P(40, 6)}L${P(54, -26)}"/>${[
        [-50, 6],
        [-34, -26],
        [-4, -30],
        [4, 2],
        [-22, 24],
        [8, 22],
        [24, -6],
        [40, 6],
        [54, -26],
      ]
        .map((q) => `<circle class="gs-nd" cx="${cx + q[0] * u}" cy="${gy + q[1] * u}" r="${2.6 * u + 1}"/>`)
        .join("")}<circle class="gs-pt gs-pulse" cx="${cx + 30 * u}" cy="${gy + 24 * u}" r="${4 * u + 1}"/>`;
    else if (kind === "locate")
      g = `<path class="gs-gr" d="${[-40, -20, 0, 20, 40].map((q) => `M${P(q, -30)}V${(gy + 30 * u).toFixed(1)}`).join("")}${[-30, -10, 10, 30].map((q) => `M${P(-50, q)}H${(cx + 50 * u).toFixed(1)}`).join("")}"/><circle class="gs-rg" cx="${cx + 8 * u}" cy="${gy - 2 * u}" r="${18 * u}"/><path class="gs-rt" d="M${P(8, -28)}V${(gy - 14 * u).toFixed(1)}M${P(8, 10)}V${(gy + 24 * u).toFixed(1)}M${P(-18, -2)}H${(cx - 4 * u).toFixed(1)}M${P(20, -2)}H${(cx + 34 * u).toFixed(1)}"/><circle class="gs-pt gs-pulse" cx="${cx + 8 * u}" cy="${gy - 2 * u}" r="${4.6 * u + 1}"/>`;
    else
      g =
        [
          [54, 30, -8],
          [40, 21, -4],
          [26, 13, 2],
          [12, 6, 6],
        ]
          .map(
            (q, k) =>
              `<ellipse class="gs-ct" cx="${cx + q[2] * u}" cy="${gy + k * 1.5 * u}" rx="${q[0] * u}" ry="${q[1] * u}" transform="rotate(${-10 + k * 4} ${cx} ${gy})" style="stroke-opacity:${0.45 + k * 0.18}"/>`,
          )
          .join("") + `<circle class="gs-pt gs-pulse" cx="${cx + 7 * u}" cy="${gy + 5 * u}" r="${3.6 * u + 1}"/>`;
    return `<g class="gis" pointer-events="none"><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#${id})"><path class="gisg" d="${[-0.66, -0.33, 0, 0.33, 0.66].map((q) => `M${cx + q * r} ${cy - r}V${cy + r}M${cx - r} ${cy + q * r}H${cx + r}`).join("")}"/></g>${g}</g>`;
  };
  deck.gisIn = gisIn;
  /* the platform's name, in the lower part of the disc */
  const gisTx = (cx, cy, r) => {
    const f = Math.round(r * 0.3);
    return `<text x="${cx}" y="${cy + r * 0.3}" text-anchor="middle" font-size="${f}" font-weight="900" fill="#fff">المنصة</text><text x="${cx}" y="${cy + r * 0.3 + f * 1.18}" text-anchor="middle" font-size="${f}" font-weight="900" fill="#f0d968">الموحّدة</text>`;
  };
  deck.gisTx = gisTx;
}
