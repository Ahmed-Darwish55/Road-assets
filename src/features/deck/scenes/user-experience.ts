// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «user-experience» — واجهة واحدة… تتكيّف مع من يستخدمها
 * Reads from the project JSON: uxPrinciples
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, UX_I, hb, shotImg, shotNow, stage, still } = deck;
  const { uxPrinciples } = deck.data;
  /* 19 UX */
  return {
    html: `<div class="ux"><div class="uxl">${uxPrinciples.map((p, k) => `<div class="card pop">${hb(UX_I[k], p[0])}<p>${p[1]}</p></div>`).join("")}</div>
 <div class="dev pop"><div class="sw" id="sw">${[
   ["lang", "ar", "عربي", 1],
   ["lang", "en", "English", 0],
 ]
   .map((b) => `<button data-k="${b[0]}" data-v="${b[1]}" aria-pressed="${!!b[3]}">${b[2]}</button>`)
   .join("")}</div>
 <div class="uxshot" id="uxshot" tabindex="0" role="button" aria-label="تكبير الشاشة">${["ar", "en"].map((k) => `<div class="uxs${k == "ar" ? " on" : ""}" data-l="${k}">${shotImg(k)}</div>`).join("")}</div></div></div></div>`,
    on: (tl, sc) => {
      let lang = "ar",
        box = null;
      const draw = () => {
        $$("#uxshot .uxs").forEach((u) => u.classList.toggle("on", u.dataset.l == lang));
        $$("#sw button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v == lang));
      };
      const shut = () => {
        if (!box) return;
        const b = box;
        box = null;
        still
          ? b.remove()
          : gsap.to(b, {
              opacity: 0,
              duration: 0.25,
              ease: "power2.in",
              onComplete: () => b.remove(),
            });
      };
      const open = () => {
        box = document.createElement("div");
        box.className = "shotbox";
        box.innerHTML = `<img src="${shotNow(lang)}" alt="">`;
        stage.appendChild(box);
        box.addEventListener("click", shut);
        still ||
          gsap.fromTo(
            box,
            {
              opacity: 0,
            },
            {
              opacity: 1,
              duration: 0.3,
            },
          );
        still ||
          gsap.fromTo(
            box.firstChild,
            {
              scale: 0.72,
            },
            {
              scale: 1,
              duration: 0.55,
              ease: "back.out(1.4)",
            },
          );
      };
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $("#sw").addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          lang = b.dataset.v;
          draw();
        });
        $("#uxshot").addEventListener("click", open);
        $("#uxshot").addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
        deck.listen(document, "keydown", (e) => {
          if (e.key === "Escape") shut();
        });
      }
      lang = "ar";
      draw();
    },
  };
});
