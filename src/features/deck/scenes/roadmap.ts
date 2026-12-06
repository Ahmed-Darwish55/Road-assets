// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import { defineScene } from "../engine/defineScene";

/**
 * Scene «roadmap» — نؤسّس، ثم نطوّر، ثم نشغّل
 * Reads from the project JSON: roadmap — [[kicker, iconKey, title, [line, …]], …]; the first phase is the live one, the rest are `todo`.
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { ic } = deck;
  const { roadmap = [] } = deck.data;
  /* 23 roadmap */
  return {
    html: `<div class="rm" style="position:absolute;inset:14px 0 0 0"><svg viewBox="0 0 1354 60" preserveAspectRatio="none" aria-hidden="true"><path class="draw" d="M1354 30 H903" stroke="var(--gold-hi)" stroke-width="5" fill="none"/><path class="fade" d="M903 30 H0" stroke="var(--mute)" stroke-width="4" stroke-dasharray="14 12" fill="none"/></svg>
 <div class="phases">${roadmap
   .map(
     (p, i) =>
       `<div class="ph${i ? " todo" : ""}"><div class="dot pop">${i + 1}</div><small>${p[0]}</small><h3 class="hh">${ic(p[1])}${p[2]}</h3><ul>${p[3].map((x) => `<li class="rise">${x}</li>`).join("")}</ul></div>`,
   )
   .join("")}</div></div>`,
  };
});
