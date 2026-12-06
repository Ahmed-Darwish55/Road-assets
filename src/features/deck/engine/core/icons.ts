// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * Line-icon set (24px grid) and small illustrations shared by every scene.
 */
export default function icons(deck: DeckContext) {
  /* ================= icons ================= */
  const I = {
    cam: '<rect x="3" y="7" width="12" height="9" rx="2"/><path d="M15 10l6-3v9l-6-3"/>',
    bars: '<path d="M4 20v-7M10 20V6M16 20v-10M22 20V3"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    warn: '<path d="M12 3l10 17H2z"/><path d="M12 10v5M12 17.5v.5"/>',
    truck:
      '<rect x="2" y="8" width="12" height="8"/><path d="M14 11h4l4 3v2h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    cop: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="3"/>',
    tool: '<path d="M14 6a4 4 0 00-5 5L3 17l4 4 6-6a4 4 0 005-5l-3 3-3-3z"/>',
    road: '<path d="M5 21L9 3M19 21L15 3M12 5v3M12 11v3M12 17v3"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
    screen: '<path d="M4 5h16v11H4zM9 20h6M12 16v4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    chart: '<path d="M4 20h16M7 16l4-5 3 3 5-7"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    crown: '<path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z"/>',
    helmet: '<path d="M4 16a8 8 0 0116 0v2H4z"/><path d="M12 8v6"/>',
    shield: '<path d="M12 3l8 3v6c0 4.6-3.4 7.9-8 9-4.6-1.1-8-4.4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    antenna:
      '<circle cx="12" cy="10" r="1.6"/><path d="M12 12v9M8.5 6.5a5 5 0 000 7M15.5 6.5a5 5 0 010 7M5.6 3.6a9 9 0 000 12.8M18.4 3.6a9 9 0 010 12.8"/>',
    wallet: '<path d="M3 7.5h16a2 2 0 012 2V18a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M3 7.5L15 4v3.5M16 14h2"/>',
    team: '<circle cx="9" cy="8" r="3.3"/><path d="M2.5 20c0-3.7 2.9-5.8 6.5-5.8s6.5 2.1 6.5 5.8M16 4.8a3.3 3.3 0 010 6.4M17.6 14.6c2.3.6 3.9 2.4 3.9 5.4"/>',
    link: '<path d="M10 14a4.2 4.2 0 006 0l3-3a4.2 4.2 0 00-6-6l-1.2 1.2M14 10a4.2 4.2 0 00-6 0l-3 3a4.2 4.2 0 006 6l1.2-1.2"/>',
    cloud: '<path d="M7 19h10.5a4 4 0 00.4-8A6 6 0 006.4 10.4 4.3 4.3 0 007 19z"/><path d="M12 16v-5M9.8 13.2L12 11l2.2 2.2"/>',
    checkC: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8 5.4-5.5"/>',
    xC: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    plusC: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
    alertC: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.3v.2"/>',
    swap: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
    sync: '<path d="M20 12a8 8 0 01-14.3 4.9M4 12a8 8 0 0114.3-4.9"/><path d="M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
    server:
      '<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4"/>',
    building: '<path d="M4 21V5.5L12 3v18M12 8.5h8V21M2 21h20M7.5 8h1.5M7.5 12h1.5M7.5 16h1.5M15.5 12h1.5M15.5 16h1.5"/>',
    unlock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 017.6-1.7M12 14v2.5"/>',
    pin: '<path d="M12 21s-7-6-7-11.5a7 7 0 0114 0C19 15 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    map: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.3"/><path d="M5.7 16.3c.6-1.5 1.8-2.3 3.3-2.3s2.7.8 3.3 2.3M14.5 10h4M14.5 13.5h3"/>',
    ruler: '<path d="M3 16L16 3l5 5L8 21z"/><path d="M7 12l2 2M10 9l1.5 1.5M13 6l2 2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
    history: '<path d="M3.5 12a8.5 8.5 0 102.5-6"/><path d="M3 3.5V8h4.5M12 7.5V12l3 2"/>',
    bell: '<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
    headset:
      '<path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    siren: '<path d="M7 18v-5a5 5 0 0110 0v5"/><path d="M5 18h14v3H5zM12 3v2M4.5 6l1.5 1.5M19.5 6L18 7.5M12 11v4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 000-7h-9a3.5 3.5 0 010-7H16"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    flag: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    scale: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-3 6.5a3 3 0 006 0zM19 7l-3 6.5a3 3 0 006 0z"/>',
    paint:
      '<rect x="4" y="3" width="13" height="6" rx="1.5"/><path d="M17 6h3v6h-8v3"/><rect x="10.5" y="15" width="3" height="6" rx="1"/>',
    km: '<path d="M7 21V9a5 5 0 0110 0v12"/><path d="M5 21h14M9.5 12h5M9.5 15.5h5"/>',
    signpost: '<path d="M12 3v18M9 21h6M12 5h7l2 2.5-2 2.5h-7M12 12.5H5l-2 2.5 2 2.5h7"/>',
    pave: '<rect x="2" y="7" width="20" height="13" rx="1.5"/><path d="M2 11.5h20M2 15.8h20M10 7l2 4.5-1.5 4.3 1 4.2"/>',
    crash:
      '<path d="M5 16.5H3.5V13l2-4.5h7.5l3 4.5h3a1.5 1.5 0 011.5 1.5v2H19M9 16.5h6"/><circle cx="7" cy="16.5" r="2"/><circle cx="17" cy="16.5" r="2"/><path d="M18.5 2.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7z"/>',
    lanes: '<path d="M4 21L7 3M20 21L17 3M12 19v-8M9 14l3-3 3 3"/>',
    barrier: '<path d="M2 8h20v5H2zM5 13v7M19 13v7M7 8l-3 5M13 8l-3 5M19 8l-3 5"/>',
    cone: '<path d="M10 3h4l5.5 16h-15z"/><path d="M7.7 10.5h8.6M6.2 15h11.6M3 21h18"/>',
    bridge: '<path d="M2 17h20M2 11.5c4 0 6-5 10-5s6 5 10 5M6 17V9.5M12 17V6.5M18 17V9.5M4 17v3M20 17v3"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 1.6M9.5 2.5h5M12 2.5V6"/>',
    gauge:
      '<path d="M3.5 17a8.5 8.5 0 1117 0"/><path d="M12 15.5l4.5-5"/><circle cx="12" cy="16" r="1.4"/><path d="M6 13h1.5M16.5 13H18M12 7.5V9"/>',
    pulse: '<path d="M2 12h4l3-7 5 14 3-7h5"/>',
    grid: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 14.8h18M9.5 4v16"/>',
    fx: '<path d="M14 4c-2.5 0-3.2 1.7-3.6 4L9 16c-.4 2.3-1.1 4-3.6 4M7.5 10h6M15 13l5 6M20 13l-5 6"/>',
    access: '<circle cx="12" cy="4.5" r="1.8"/><path d="M4.5 8.5l7.5 1.5 7.5-1.5M12 10v4.5M12 14.5l-3.5 6.5M12 14.5l3.5 6.5"/>',
    lang: '<path d="M3 5h10M8 3v2M5 5c1 4 3.6 6.8 7 8M11 5c-1 4-3.6 6.8-7 8M13 21l4-9 4 9M14.4 18h5.2"/>',
    devices:
      '<rect x="2" y="4" width="14" height="11" rx="1.5"/><path d="M6 19h6M9 15v4"/><rect x="17" y="8" width="5" height="12" rx="1.5"/>',
    star: '<path d="M12 2.8l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17l-5.5 3 1-6.2L3 9.4l6.2-.9z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 7z"/><circle cx="7.5" cy="8" r="1.4"/>',
    gov: '<path d="M2 10l10-6 10 6zM4 21h16M6 10v11M10 10v11M14 10v11M18 10v11"/>',
    spark:
      '<path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z"/><path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    blocks:
      '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><path d="M17 13.5v7M13.5 17h7"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
    rocket:
      '<path d="M12.5 15.5l-4-4C10 6.5 13.8 3.5 20.5 3.5c0 6.7-3 10.5-8 12z"/><path d="M8.5 11.5l-4-.8 3-3.2 4.2.3M12.5 15.5l.8 4 3.2-3-.3-4.2M5 19c.5-2 1.5-3 3-3.5"/><circle cx="15.5" cy="8.5" r="1.4"/>',
    bricks:
      '<rect x="3" y="15" width="18" height="5" rx="1"/><rect x="5.5" y="9.5" width="13" height="5.5" rx="1"/><rect x="8.5" y="4" width="7" height="5.5" rx="1"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.4-4.4"/>',
    pen: '<path d="M4 20l1-4.5L16 4.5a2.1 2.1 0 013 3L8 18.5z"/><path d="M14 7l3 3"/>',
    code: '<path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/>',
    upload: '<path d="M12 15.5V4M7.5 8.5L12 4l4.5 4.5M4 15.5V20h16v-4.5"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    tasks: '<path d="M10 6h10M10 12h10M10 18h10M3.5 6l1.5 1.5 2.5-2.5M3.5 12l1.5 1.5 2.5-2.5M3.5 18l1.5 1.5 2.5-2.5"/>',
    medic: '<path d="M9 3.5h6v5.5h5.5v6H15v5.5H9V15H3.5V9H9z"/>',
    heart: '<path d="M12 20.5s-8-4.6-8-10.4A4.4 4.4 0 0112 7.4a4.4 4.4 0 018 2.7c0 5.8-8 10.4-8 10.4z"/>',
    closure: '<path d="M4 21L7 3M20 21L17 3"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>',
    scan: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16"/>',
    wave: '<path d="M2 14c2-4 3.5-4 5 0s3.5 4 5 0 3.5-4 5 0 3.5 4 5 0"/><path d="M2 20h20"/>',
    tire: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21"/>',
    radar: '<path d="M3.5 10a12 12 0 0117 0M6.5 13a7.5 7.5 0 0111 0M9.5 16a3.3 3.3 0 015 0"/><path d="M12 19.5v.5M2 22h20"/>',
    deflect: '<path d="M2 8c4 7 16 7 20 0"/><path d="M12 2.5v8M9 7.5l3 3 3-3M2 20h20"/>',
    rain: '<path d="M7 15h10.5a4 4 0 00.4-8A6 6 0 006.4 6.4 4.3 4.3 0 007 15z"/><path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5"/>',
    vms: '<rect x="3" y="3.5" width="18" height="10" rx="1.5"/><path d="M8 13.5V21M16 13.5V21M6.5 7.5h2M10.5 7.5h3M15.5 7.5h2M6.5 10h11"/>',
    bulb: '<path d="M9 17.5h6M10 21h4M8.5 14.5a6 6 0 117 0c-.6.5-1 1.3-1 2.2v.8h-5v-.8c0-.9-.4-1.7-1-2.2z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    send: '<path d="M21 3L3 10.5l7.5 3zM21 3l-6.5 18-4-7.5"/>',
    box: '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
  };
  deck.I = I;
  const ic = (k, c = "currentColor", w = 1.8, cls = "") =>
    `<svg${cls ? ` class="${cls}"` : ""} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
  deck.ic = ic;
  const AIC = (k, x, y, c, z = 0.8, w = 2.1) =>
    `<g transform="translate(${x - 12 * z} ${y - 12 * z}) scale(${z})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${I[k]}</g>`;
  deck.AIC = AIC;
  const sign = `<svg viewBox="0 0 66 60"><path d="M33 4L62 55H4z" fill="#f3f1e8" stroke="#A8483D" stroke-width="6" stroke-linejoin="round"/><path d="M33 22v16M33 45v1" stroke="#1b2522" stroke-width="5" stroke-linecap="round"/></svg>`;
  deck.sign = sign;
  const signK = (k) =>
    `<svg viewBox="0 0 66 60" aria-hidden="true"><path d="M33 4L62 55H4z" fill="#f3f1e8" stroke="#A8483D" stroke-width="6" stroke-linejoin="round"/><g transform="translate(21.6 26.3) scale(.95)" fill="none" stroke="#1b2522" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${I[k]}</g></svg>`;
  deck.signK = signK;
  const hb = (k, t) => `<b class="hb">${ic(k)}<span>${t}</span></b>`;
  deck.hb = hb;
  const chipI = (k, t, cls = "") => `<span class="chip ${cls}"><span class="ci">${ic(k)}</span>${t}</span>`;
  deck.chipI = chipI;
  const ILL = {
    map: `<rect class="ib" x="1" y="1" width="218" height="118" rx="12"/><path class="ln" d="M-4 92C40 70 84 98 128 64S196 34 224 44"/><path class="ln" d="M46-4C58 40 74 74 62 124"/><path class="ln t" d="M158-4C146 44 176 82 164 124"/><circle class="ping" cx="62" cy="40" r="7"/><circle class="ar" cx="62" cy="40" r="7"/><circle class="au" cx="96" cy="78" r="6"/><circle class="ag" cx="152" cy="54" r="6"/>`,
    dash: `<rect class="ib" x="1" y="1" width="218" height="118" rx="12"/>${[0, 1, 2].map((i) => `<rect class="fz" x="${12 + i * 68}" y="12" width="60" height="34" rx="6"/><rect class="${["au", "ag", "ar"][i]}" x="${18 + i * 68}" y="22" width="${[34, 44, 24][i]}" height="6" rx="3"/><rect class="fz" x="${18 + i * 68}" y="33" width="26" height="4" rx="2"/>`).join("")}<path class="su dw" pathLength="100" d="M14 104L46 84 76 92 108 66 140 76 172 54 206 60"/>`,
    wall: `${[0, 1, 2, 3, 4, 5]
      .map((i) => {
        const x = 3 + (i % 3) * 72,
          y = 6 + Math.floor(i / 3) * 56;
        return `<rect class="ib${i == 1 ? " hl" : ""}" x="${x}" y="${y}" width="66" height="50" rx="7"/><path class="ln t" d="M${x + 8} ${y + 34}l14-10 12 6 16-12 10 4"/>${i == 1 ? `<circle class="ar blink" cx="${x + 56}" cy="${y + 10}" r="4"/>` : ""}`;
      })
      .join("")}`,
    cams: `${[0, 1, 2, 3]
      .map((i) => {
        const x = 3 + (i % 2) * 108,
          y = 6 + Math.floor(i / 2) * 56;
        return `<rect class="ib" x="${x}" y="${y}" width="104" height="50" rx="7"/><path class="ln t" d="M${x + 12} ${y + 38}h56"/><circle class="${i == 2 ? "ar blink" : "ag"}" cx="${x + 92}" cy="${y + 11}" r="4"/>`;
      })
      .join("")}<rect class="scanl" x="3" y="6" width="104" height="3" rx="1.5"/>`,
    chart: `<path class="ln t" d="M8 114H212"/>${[34, 58, 44, 76, 62, 92, 70].map((h, i) => `<rect class="${i == 5 ? "au" : "fz"} bu" style="animation-delay:${(i * 0.06).toFixed(2)}s" x="${14 + i * 29}" y="${110 - h}" width="20" height="${h}" rx="4"/>`).join("")}<path class="su dw" pathLength="100" d="M24 70L53 50 82 62 111 36 140 46 169 16 198 32"/>`,
    gauge: `<path class="ln" style="stroke-width:12" d="M40 104A70 70 0 01180 104"/><path class="su dw" pathLength="100" style="stroke-width:12;--to:28" d="M40 104A70 70 0 01180 104"/><g class="needle"><path class="su" style="stroke:var(--ink)" d="M110 104L148 58"/></g><circle class="au" cx="110" cy="104" r="7"/>`,
    road: `<path class="fz" d="M82 4H138L208 118H12z"/><path class="ln" style="stroke:#e3c64a;stroke-width:3;stroke-dasharray:10 9" d="M110 8V114"/><path class="ar" opacity=".75" d="M46 80h44l-5 16H38z"/><path class="su" d="M148 28l6 8-4 6 6 8 -3 5"/>`,
    bridge: `<path class="ln" d="M4 76H216"/><path class="su dw" pathLength="100" d="M20 76C56 2 164 2 200 76"/>${[50, 80, 110, 140, 170].map((x) => `<path class="ln t" d="M${x} ${(22 + 54 * Math.pow((x - 110) / 90, 2)).toFixed(1)}V76"/>`).join("")}<rect class="fz" x="16" y="76" width="10" height="34"/><rect class="fz" x="194" y="76" width="10" height="34"/><path class="ln t" d="M4 112c10-6 20-6 30 0s20 6 30 0 20-6 30 0 20 6 30 0 20-6 30 0 20 6 30 0 20-6 30 0"/>`,
    list: `${[0, 1, 2, 3].map((i) => `<rect class="ib" x="3" y="${5 + i * 28}" width="214" height="23" rx="6"/><rect class="${i < 2 ? "au" : "fz"}" x="190" y="${11 + i * 28}" width="12" height="12" rx="3"/><rect class="${i < 2 ? "ag" : "fz"}" x="20" y="${14 + i * 28}" width="${[120, 90, 70, 100][i]}" height="6" rx="3"/>`).join("")}`,
  };
  const ill = (k) => `<svg class="ill" viewBox="0 0 220 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${ILL[k]}</svg>`;
  deck.ill = ill;
  const flow = (a) =>
    `<div class="flow2" style="--n:${a.length}">${a.map((s) => `<div class="fs pop"><span class="fn">${s[3] ? ic(s[3], "currentColor", 1.7) : ""}${s[2] ? `<em>${s[2]}</em>` : ""}</span><b>${s[0]}</b>${s[1] ? `<span class="fd">${s[1]}</span>` : ""}</div>`).join("")}</div>`;
  deck.flow = flow;
  const tiles = (a, cols = 2) =>
    `<div class="tiles" style="grid-template-columns:repeat(${cols},1fr)">${a.map((t) => `<div class="tile pop">${t[3] ? `<span class="ti">${ic(t[3])}</span>` : ""}<b data-n="${t[0]}"${t[2] ? ` data-s="${t[2]}"` : ""}>0</b><span>${t[1]}</span></div>`).join("")}</div>`;
  deck.tiles = tiles;
}
