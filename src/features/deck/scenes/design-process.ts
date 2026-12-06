// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «design-process» — نتفق على الشكل قبل أن نكتب الكود
 * Reads from the project JSON: —
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $$, el, shotImg, shotNow, stage, still, tiles } = deck;
  /* 20 design process */
  return {
    html: `<div class="fill">
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px">${[
   ["1 · المتطلبات", "وثائق متطلبات لكل نظام", "sk"],
   ["2 · نموذج تفاعلي", "يُجرَّب ويُراجَع مع الهيئة", "wf"],
   ["3 · شاشة معتمدة", "تدخل بعدها إلى التطوير", "ui"],
 ]
   .map(
     (p) =>
       `<div class="card pop dsc" style="padding:14px" data-s="${
         {
           sk: "d1",
           wf: "d2",
           ui: "v41",
         }[p[2]]
       }" tabindex="0" role="button"><div class="dsv"><svg viewBox="0 0 400 150" style="width:100%;height:190px" data-k="${p[2]}"></svg><span class="dpv">${shotImg(
         {
           sk: "d1",
           wf: "d2",
           ui: "v41",
         }[p[2]],
         "dimg",
       )}</span></div><b style="margin-top:8px">${p[0]}</b><p>${p[1]}</p></div>`,
   )
   .join("")}</div>
 <div style="display:grid;grid-template-columns:1fr;gap:18px;align-content:start">${tiles(
   [
     [8, "نماذج تفاعلية مكوّدة", "", "screen"],
     [8, "وثائق متطلبات", "", "doc"],
     [5, "أنظمة تُفتح من هذا العرض", "", "grid"],
   ],
   3,
 )}</div></div></div>`,
    on: (tl, sc) => {
      if (!sc.dataset.z) {
        sc.dataset.z = 1;
        let box = null;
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
        const open = (k) => {
          box = document.createElement("div");
          box.className = "shotbox";
          box.innerHTML = `<img src="${shotNow(k)}" alt="">`;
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
        sc.addEventListener("click", (e) => {
          const c = e.target.closest(".dsc");
          if (c) open(c.dataset.s);
        });
        sc.addEventListener("keydown", (e) => {
          const c = e.target.closest(".dsc");
          if (c && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            open(c.dataset.s);
          }
        });
        deck.listen(document, "keydown", (e) => {
          if (e.key === "Escape") shut();
        });
      }
      $$("svg[data-k]", sc).forEach((s) => {
        if (s.dataset.b) return;
        s.dataset.b = 1;
        const k = s.dataset.k,
          c = k == "sk" ? "var(--mute)" : k == "wf" ? "var(--gold-hi)" : "#4D7F71",
          da = k == "sk" ? "6 6" : "";
        el(
          "rect",
          {
            x: 10,
            y: 8,
            width: 380,
            height: 134,
            rx: 10,
            fill: k == "ui" ? "#f4f5f3" : "none",
            stroke: c,
            "stroke-width": 2.5,
            "stroke-dasharray": da,
            class: "draw",
          },
          s,
        );
        el(
          "rect",
          {
            x: 10,
            y: 8,
            width: 380,
            height: 24,
            rx: 8,
            fill: k == "ui" ? "#4D7F71" : "none",
            stroke: c,
            "stroke-width": 2,
            "stroke-dasharray": da,
            class: "fade",
          },
          s,
        );
        el(
          "rect",
          {
            x: 240,
            y: 42,
            width: 140,
            height: 90,
            rx: 8,
            fill: k == "ui" ? "rgba(77,127,113,.25)" : "none",
            stroke: c,
            "stroke-width": 2,
            "stroke-dasharray": da,
            class: "fade",
          },
          s,
        );
        [0, 1, 2].forEach((i) =>
          el(
            "rect",
            {
              x: 22,
              y: 42 + i * 31,
              width: 200,
              height: 24,
              rx: 6,
              fill: k == "ui" ? (i == 0 ? "#B99C16" : "rgba(77,127,113,.3)") : "none",
              stroke: c,
              "stroke-width": 2,
              "stroke-dasharray": da,
              class: "fade",
            },
            s,
          ),
        );
        if (k == "sk")
          el(
            "path",
            {
              d: "M250 120 l40-50 30 30 40-45",
              fill: "none",
              stroke: c,
              "stroke-width": 2.5,
              class: "draw",
            },
            s,
          );
        if (k == "ui")
          el(
            "path",
            {
              d: "M250 110 q60-50 120-30",
              fill: "none",
              stroke: "#B99C16",
              "stroke-width": 5,
              "stroke-linecap": "round",
              class: "draw",
            },
            s,
          );
      });
    },
  };
});
