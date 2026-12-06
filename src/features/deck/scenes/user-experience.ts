// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «user-experience» — واجهة واحدة… تتكيّف مع من يستخدمها
 * Reads from the project JSON: uxPrinciples
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, UX_I, glassOpen, glassShut, hb, shotImg, still } = deck;
  const { uxPrinciples } = deck.data;
  /* 19 UX */
  return {
    html: `<div class="ux"><div class="uxl">${uxPrinciples.map((p, k) => `<div class="card pop">${hb(UX_I[k], p[0])}<p>${p[1]}</p></div>`).join("")}</div>
 <div class="dev pop"><div class="sw swg" id="sw"><i class="swt" id="swt"></i>${[
   ["lang", "ar", "عربي", 1],
   ["lang", "en", "English", 0],
 ]
   .map((b) => `<button data-k="${b[0]}" data-v="${b[1]}" aria-pressed="${!!b[3]}">${b[2]}</button>`)
   .join("")}</div>
 <div class="uxshot" id="uxshot" tabindex="0" role="button" aria-label="تكبير الشاشة">${["ar", "en"].map((k) => `<div class="uxs${k == "ar" ? " on" : ""}" data-l="${k}">${shotImg(k)}</div>`).join("")}</div></div></div></div>`,
    on: (tl, sc) => {
      let lang = "ar",
        box = null;
      /* v167 · the language switch behaves like a liquid-glass segmented control: the thumb stretches as it leaves, travels and settles on a spring; the screen it leaves slides away softly and the other one arrives from the opposite side */
      const us = $$("#uxshot .uxs"),
        thumb = $("#swt"),
        k = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sc")) || 1;
      const place = (anim) => {
        const b = $(`#sw button[data-v="${lang}"]`),
          x = b.offsetLeft,
          w = b.offsetWidth;
        $$("#sw button").forEach((q) => q.setAttribute("aria-pressed", q.dataset.v == lang));
        if (!anim || still) {
          gsap.set(thumb, {
            x,
            width: w,
            scaleX: 1,
            scaleY: 1,
          });
          return;
        }
        gsap.killTweensOf(thumb);
        gsap
          .timeline()
          .to(
            thumb,
            {
              scaleY: 0.82,
              scaleX: 1.22,
              duration: 0.14,
              ease: "power2.out",
            },
            0,
          )
          .to(
            thumb,
            {
              x,
              width: w,
              duration: 0.6,
              ease: "elastic.out(1,.72)",
            },
            0.04,
          )
          .to(
            thumb,
            {
              scaleX: 1,
              scaleY: 1,
              duration: 0.7,
              ease: "elastic.out(1.1,.45)",
            },
            0.16,
          );
      };
      const show = (anim) => {
        us.forEach((u) => {
          const on = u.dataset.l == lang,
            dir = lang == "en" ? -1 : 1;
          u.classList.toggle("on", on);
          gsap.killTweensOf(u);
          if (!anim || still) {
            gsap.set(u, {
              opacity: on ? 1 : 0,
              x: 0,
              scaleX: 1,
              scaleY: 1,
              filter: "none",
            });
            return;
          }
          if (on)
            gsap
              .timeline()
              .fromTo(
                u,
                {
                  opacity: 0,
                  x: -dir * 90,
                  filter: "blur(10px)",
                },
                {
                  opacity: 1,
                  x: 0,
                  filter: "blur(0px)",
                  duration: 0.5,
                  ease: "power3.out",
                },
                0.08,
              )
              .fromTo(
                u,
                {
                  scaleX: 0.86,
                },
                {
                  scaleX: 1,
                  duration: 0.95,
                  ease: "elastic.out(1.05,.6)",
                },
                0.08,
              )
              .fromTo(
                u,
                {
                  scaleY: 0.9,
                },
                {
                  scaleY: 1,
                  duration: 1.05,
                  ease: "elastic.out(1.1,.52)",
                },
                0.11,
              );
          else
            gsap.to(u, {
              opacity: 0,
              x: dir * 70,
              scaleX: 0.94,
              scaleY: 0.94,
              filter: "blur(8px)",
              duration: 0.32,
              ease: "power2.in",
            });
        });
      };
      const shut = glassShut;
      const open = () => glassOpen(lang, $("#uxshot .uxs.on"));
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $("#sw").addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b || b.dataset.v == lang) return;
          lang = b.dataset.v;
          place(true);
          show(true);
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
      show(false);
      place(false);
      tl.add(() => place(false), 0.9);
    },
  };
});
