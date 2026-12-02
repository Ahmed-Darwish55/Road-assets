// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «user-experience» — واجهة واحدة… تتكيّف مع من يستخدمها
 * Reads from the project JSON: uxPrinciples
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, UX_I, hb, still } = deck;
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
 <div class="mini"><div class="f" id="mf" dir="rtl"><div class="hd"><span id="mT">الصورة التشغيلية</span><span>☰</span></div><div class="bd"><div class="kp">${[1, 2, 3].map((i) => `<div class="k"><span class="kl"></span><b></b></div>`).join("")}</div><div class="mp"></div></div></div></div></div></div>`,
    on: (tl, sc) => {
      const st = {
          lang: "ar",
          mode: "lt",
          size: "d",
        },
        L = {
          ar: ["الصورة التشغيلية", ["حوادث نشطة", "كاميرات متصلة", "مناطق عمل"]],
          en: ["Operations picture", ["Active incidents", "Cameras online", "Work zones"]],
        },
        V = ["—", "—", "—"];
      const draw = () => {
        const f = $("#mf");
        f.dir = st.lang == "ar" ? "rtl" : "ltr";
        f.classList.toggle("dk", st.mode == "dk");
        f.classList.toggle("m", st.size == "m");
        $("#mT").textContent = L[st.lang][0];
        $$(".k", f).forEach((k, i) => {
          $(".kl", k).textContent = L[st.lang][1][i];
          $("b", k).textContent = V[i];
        });
        $$("#sw button").forEach((b) => b.setAttribute("aria-pressed", st[b.dataset.k] == b.dataset.v));
      };
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $("#sw").addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          st[b.dataset.k] = b.dataset.v;
          draw();
          still ||
            gsap.fromTo(
              "#mf .k",
              {
                x: st.lang == "ar" ? 20 : -20,
                opacity: 0.3,
              },
              {
                x: 0,
                opacity: 1,
                duration: 0.35,
                stagger: 0.06,
              },
            );
        });
      }
      draw();
    },
  };
});
