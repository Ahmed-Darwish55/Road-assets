// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import { defineScene } from "../engine/defineScene";

/**
 * Scene «standards» — نموذج بيانات مبني على معايير دولية
 * Reads from the project JSON: standards
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $$, ic, still } = deck;
  const { standards } = deck.data;
  return {
    html: `<div class="std">
 ${standards
   .map(
     ([n, rows]) => `<div class="stdc"><b class="stdw" style="direction:ltr">${n}</b><i class="stdu"></i>
  <ul>${rows.map((r) => `<li>${ic(r[1])}${r[0] ? `<em style="direction:ltr">${r[0]}</em>` : ""}<span>${r[2]}</span></li>`).join("")}</ul></div>`,
   )
   .join("")}</div>`,
    on: (tl, sc) => {
      if (still) return;
      tl.fromTo(
        $$(".stdw", sc),
        {
          y: 26,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.14,
          ease: "power3.out",
        },
        0.15,
      )
        .fromTo(
          $$(".stdu", sc),
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 0.6,
            stagger: 0.14,
            ease: "power2.out",
          },
          0.3,
        )
        .fromTo(
          $$(".stdc li", sc),
          {
            x: 24,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.07,
            ease: "power2.out",
          },
          0.5,
        )
        .fromTo(
          $$(".stdc", sc).slice(1),
          {
            "--dv": 0,
          },
          {
            "--dv": 1,
            duration: 0.8,
            stagger: 0.14,
            ease: "power2.inOut",
          },
          0.2,
        );
    },
  };
});
