// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import { defineScene } from "../engine/defineScene";

/**
 * Scene «screens» — المنصة بالعربية والإنجليزية
 * Reads from the project JSON: —
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, glassOpen, glassShut, ic, shotImg, still } = deck;
  /* the platform as it is: two real screens, Arabic and English. A click enlarges one; a second click (or Esc) puts it back. */
  return {
    html: `<div class="shots">${[
      ["ar", "العربية", "rtl"],
      ["en", "English", "ltr"],
    ]
      .map(
        (q) =>
          `<figure class="shot" data-k="${q[0]}" tabindex="0" role="button" aria-label="${q[1]}"><span class="shf">${shotImg(q[0])}</span><figcaption style="direction:${q[2]}">${ic("lang")}${q[1]}</figcaption></figure>`,
      )
      .join("")}</div>`,
    on: (tl, sc) => {
      const fs = $$(".shot", sc);
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        let box = null;
        const shut = glassShut;
        const open = (f) => glassOpen(f.dataset.k, $(".shf", f) || f);
        fs.forEach((f) => {
          f.addEventListener("click", () => open(f));
          f.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              open(f);
            }
          });
        });
        deck.listen(document, "keydown", (e) => {
          if (e.key === "Escape") shut();
        });
      }
      if (still) return;
      tl.fromTo(
        fs,
        {
          y: 46,
          opacity: 0,
          rotateX: 14,
          transformPerspective: 1400,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.95,
          stagger: 0.16,
          ease: "power3.out",
        },
        0.25,
      ).fromTo(
        $$(".shot figcaption", sc),
        {
          y: 10,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.16,
          ease: "power2.out",
        },
        0.7,
      );
    },
  };
});
