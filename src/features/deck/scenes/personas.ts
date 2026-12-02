// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «personas» — المنصة نفسها… بعين كل مستخدم
 * Reads from the project JSON: personaViews, personas
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, ic, ill, still } = deck;
  const { personaViews, personas } = deck.data;
  /* 11 personas */
  return {
    html: `<div class="ptabs" role="tablist">${personas.map((p, i) => `<button class="ptab pop" role="tab" data-i="${i}" aria-selected="${i == 0}">${ic(p[1])}${p[0]}</button>`).join("")}</div><div class="screen" id="pscreen"></div>`,
    on: (tl, sc) => {
      const show = (i, a = true) => {
        $$(".ptab", sc).forEach((t, k) => t.setAttribute("aria-selected", k == i));
        $("#pscreen").innerHTML = personas[i][2]
          .map((v) => {
            const m = personaViews[v] || ["screen", "dash"];
            return `<div class="v"><div class="vh"><span class="vi">${ic(m[0], "currentColor", 1.7)}</span>${ill(m[1])}</div><span class="vt">${v}</span></div>`;
          })
          .join("");
        a &&
          !still &&
          gsap.from("#pscreen .v", {
            y: 30,
            opacity: 0,
            scale: 0.9,
            duration: 0.45,
            stagger: 0.08,
            ease: "back.out(1.7)",
          });
      };
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $(".ptabs", sc).addEventListener("click", (e) => {
          const t = e.target.closest(".ptab");
          if (t) show(+t.dataset.i);
        });
      }
      show(0, false);
      tl.from(
        "#pscreen .v",
        {
          y: 30,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
        },
        0.7,
      );
    },
  };
});
