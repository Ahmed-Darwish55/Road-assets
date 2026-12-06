// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import { defineScene } from "../engine/defineScene";

/**
 * Scene «hub» — ما يعمل على المنصة اليوم… وما في الطريق
 * Reads from the project JSON: hubSources
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, HUB_I, I, el, gisIn, ic } = deck;
  const { hubSources } = deck.data;
  /* 10 hub */
  return {
    html: `<div class="hubwrap"><div><p class="lead" data-in style="font-size:21px">كل مصدر يُربط مرة واحدة، فيظهر لكل من يحتاجه. ستة مصادر تعمل على المنصة اليوم، وثلاثة في الطريق.</p>
 <div class="hubn"><div class="pop on"><b data-n="${hubSources.filter((h) => h[1]).length}">0</b><span>${ic("checkC")}متصلة الآن</span></div><div class="pop"><b data-n="${hubSources.filter((h) => !h[1]).length}">0</b><span>${ic("clock")}قادمة</span></div></div>
</div>
 <div style="position:relative"><div class="legend"><span><i></i>قائم</span><span><i class="d"></i>قادم</span></div><svg id="hub" viewBox="0 0 880 500"></svg></div></div>`,
    on: (tl, sc) => {
      const s = $("#hub", sc);
      if (!s.dataset.b) {
        s.dataset.b = 1;
        const cx = 440,
          cy = 250,
          rx = 318,
          ry = 200,
          g = el("g", {}, s);
        hubSources.forEach((h, i) => {
          const a = -Math.PI / 2 + i * ((2 * Math.PI) / hubSources.length),
            x = cx + rx * Math.cos(a),
            y = cy + ry * Math.sin(a);
          el(
            "path",
            {
              d: `M${x} ${y} Q${(x + cx) / 2 + (y - cy) * 0.18} ${(y + cy) / 2 - (x - cx) * 0.18} ${cx} ${cy}`,
              fill: "none",
              stroke: h[1] ? "var(--gold-hi)" : "var(--mute)",
              "stroke-width": h[1] ? 3 : 2.2,
              "stroke-dasharray": h[1] ? "10 9" : "3 9",
              "stroke-linecap": "round",
              class: "fade" + (h[1] ? " hf" : ""),
            },
            g,
          );
          const n = el(
              "g",
              {
                class: "pop",
              },
              s,
            ),
            w = h[0].length * 10 + 66;
          el(
            "rect",
            {
              x: x - w / 2,
              y: y - 24,
              width: w,
              height: 48,
              rx: 24,
              fill: h[1] ? "#35594f" : "var(--panel)",
              stroke: h[1] ? "#e3c64a" : "var(--mute)",
              "stroke-width": h[1] ? 1.5 : 1.3,
              "stroke-dasharray": h[1] ? "" : "5 5",
            },
            n,
          );
          const hg = el(
            "g",
            {
              transform: `translate(${x + w / 2 - 38} ${y - 10}) scale(.84)`,
              fill: "none",
              stroke: h[1] ? "#e3c64a" : "var(--mute)",
              "stroke-width": 2,
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
            },
            n,
          );
          hg.innerHTML = I[HUB_I[i]];
          const t = el(
            "text",
            {
              x: x - 13,
              y: y + 6,
              "text-anchor": "middle",
              "font-size": 17,
              "font-weight": 600,
              fill: h[1] ? "#fff" : "var(--mute)",
            },
            n,
          );
          t.textContent = h[0];
        });
        const c = el(
          "g",
          {
            class: "pop",
          },
          s,
        );
        el(
          "circle",
          {
            cx,
            cy,
            r: 104,
            fill: "none",
            stroke: "var(--gold-hi)",
            "stroke-opacity": 0.45,
            "stroke-width": 2,
            id: "ring",
          },
          c,
        );
        el(
          "circle",
          {
            cx,
            cy,
            r: 84,
            fill: "#4D7F71",
            stroke: "#B99C16",
            "stroke-width": 4,
          },
          c,
        );
        c.insertAdjacentHTML("beforeend", gisIn(cx, cy, 82));
        const t1 = el(
          "text",
          {
            x: cx,
            y: cy - 4,
            "text-anchor": "middle",
            "font-size": 26,
            "font-weight": 900,
            fill: "#fff",
          },
          c,
        );
        t1.textContent = "المنصة";
        const t2 = el(
          "text",
          {
            x: cx,
            y: cy + 28,
            "text-anchor": "middle",
            "font-size": 26,
            "font-weight": 900,
            fill: "#f0d968",
          },
          c,
        );
        t2.textContent = "الموحّدة";
      }
      deck.loop("#hub .hf", {
        strokeDashoffset: -190,
        duration: 5,
        ease: "none",
        repeat: -1,
      });
      deck.loop("#ring", {
        attr: {
          r: 128,
        },
        opacity: 0,
        duration: 2.2,
        repeat: -1,
        ease: "power1.out",
      });
    },
  };
});
