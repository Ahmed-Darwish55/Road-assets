// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import { defineScene } from "../engine/defineScene";

/**
 * Scene «lrs» — أين بالضبط؟ مسار + قياس بالمتر
 * Reads from the project JSON: —
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, el, hb } = deck;
  /* 15 LRS */
  return {
    html: `<div style="display:grid;grid-template-rows:1fr auto;gap:14px;height:100%"><svg id="lrs" viewBox="0 0 1354 330" style="width:100%;height:100%"></svg>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">${[
   ["قطع تحليل ثابتة", "25 م · 100 م · 1 كم — تُسجَّل عليها نتائج المسح والسلامة.", "ruler"],
   ["قطع متجانسة", "تُولَّد من تقاطع صفات الطريق: السرعة، التصنيف، السطح.", "layers"],
   ["تاريخ محفوظ", "عند تعديل الشبكة تُغلق السجلات القديمة وتنتقل المراجع إلى خليفتها.", "history"],
 ]
   .map((c) => `<div class="card pop">${hb(c[2], c[0])}<p>${c[1]}</p></div>`)
   .join("")}</div></div>`,
    on: (tl, sc) => {
      const g = $("#lrs", sc);
      if (!g.dataset.b) {
        g.dataset.b = 1;
        const T = (x, y, t, s, c, w, a) => {
          const e = el(
            "text",
            {
              x,
              y,
              "text-anchor": a || "middle",
              "font-size": s || 16,
              "font-weight": w || 600,
              fill: c || "var(--mute)",
              class: "pop",
            },
            g,
          );
          e.textContent = t;
          return e;
        };
        el(
          "rect",
          {
            x: 60,
            y: 120,
            width: 1234,
            height: 86,
            rx: 10,
            fill: "#1b2522",
            class: "fade",
          },
          g,
        );
        el(
          "path",
          {
            d: "M60 122H1294M60 204H1294",
            stroke: "#B99C16",
            "stroke-width": 3,
            class: "fade",
          },
          g,
        );
        el(
          "path",
          {
            d: "M60 163H1294",
            stroke: "#f3f1e8",
            "stroke-opacity": 0.5,
            "stroke-width": 3,
            "stroke-dasharray": "30 26",
            class: "fade",
          },
          g,
        );
        el(
          "path",
          {
            id: "rul",
            class: "draw",
            d: "M1294 250H60",
            stroke: "var(--gold-hi)",
            "stroke-width": 4,
            fill: "none",
          },
          g,
        );
        [
          [1294, "0 م", "نقطة معايرة 1"],
          [677, "2,530 م", "نقطة معايرة 2"],
          [60, "5,060 م", "نهاية المسار"],
        ].forEach((p) => {
          el(
            "circle",
            {
              cx: p[0],
              cy: 250,
              r: 9,
              fill: "var(--bgs)",
              stroke: "var(--gold-hi)",
              "stroke-width": 4,
              class: "pop",
            },
            g,
          );
          T(p[0], 284, p[1], 19, "var(--ink)", 900);
          T(p[0], 308, p[2], 14.5);
        });
        for (let i = 1; i < 20; i++) {
          if (i == 10) continue;
          el(
            "path",
            {
              d: `M${1294 - i * 61.7} 243v14`,
              stroke: "var(--gold-hi)",
              "stroke-opacity": 0.5,
              "stroke-width": 2,
              class: "fade",
            },
            g,
          );
        }
        const ax = 1294 - (1195 / 5060) * 1234;
        const s1 = el(
          "g",
          {
            class: "pop",
          },
          g,
        );
        el(
          "path",
          {
            d: `M${ax} 122V70`,
            stroke: "var(--ink)",
            "stroke-width": 3,
          },
          s1,
        );
        el(
          "rect",
          {
            x: ax - 34,
            y: 26,
            width: 68,
            height: 46,
            rx: 8,
            fill: "#4E738A",
            stroke: "#fff",
            "stroke-width": 2,
          },
          s1,
        );
        const sl = el(
          "text",
          {
            x: ax,
            y: 57,
            "text-anchor": "middle",
            "font-size": 17,
            "font-weight": 900,
            fill: "#fff",
          },
          s1,
        );
        sl.textContent = "لوحة";
        T(ax, 18, "أصل نقطي عند القياس 1,195 م", 16, "var(--ink)", 700);
        const x1 = 1294 - (3000 / 5060) * 1234,
          x2 = 1294 - (4200 / 5060) * 1234;
        el(
          "rect",
          {
            x: x2,
            y: 128,
            width: x1 - x2,
            height: 70,
            rx: 8,
            fill: "#A8483D",
            "fill-opacity": 0.55,
            stroke: "#A8483D",
            "stroke-width": 2,
            class: "pop",
          },
          g,
        );
        T((x1 + x2) / 2, 168, "منطقة عمل", 19, "#fff", 900);
        T((x1 + x2) / 2, 104, "حدث خطي: من 3,000 إلى 4,200 م", 16, "var(--ink)", 700);
        T(1294, 104, "اتجاه القياس ←", 14.5, "var(--mute)", 600, "start");
      }
    },
  };
});
