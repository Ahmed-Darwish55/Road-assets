// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import { defineScene } from "../engine/defineScene";

/**
 * Scene «centre» — منصة واحدة تغلق الدورة كلها
 * Reads from the project JSON: —
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, chipI, el, hb } = deck;
  /* 1 the centre */
  return {
    html: `<div class="split" style="grid-template-columns:1fr 640px">
 <div><p class="lead" data-in>من لحظة الرصد على الطريق حتى إغلاق البلاغ وقياس الأداء: دورة تشغيل واحدة لا تنقطع.</p>
 <h3 data-in style="margin-top:22px;font-size:20px;color:var(--gold-hi)">من أين يصل البلاغ؟</h3>
 <div class="chips" style="margin-top:10px">${[
   ["siren", "أمن الطرق"],
   ["headset", "مركز الاتصال"],
   ["screen", "مركز التحكم نفسه"],
   ["helmet", "دوريات المقاولين"],
 ]
   .map((x) => chipI(x[0], x[1], "pop"))
   .join("")}</div>
 <div class="card pop" style="margin-top:22px;border-right:5px solid var(--gold)">${hb("target", "الغاية")}<p>صورة موثوقة عن جاهزية الشبكة ومخاطرها، يُتابَع منها الحدث وتُنسَّق الاستجابة ويُقاس أداء المقاول.</p></div></div>
 <svg id="loopA" viewBox="0 0 640 460"></svg></div>`,
    on: (tl, sc) => {
      const g = $("#loopA", sc);
      if (!g.dataset.b) {
        g.dataset.b = 1;
        const names = ["نرصد ونعرض", "نتحقق ونربط", "نوجّه وننسّق", "ننفّذ ميدانيًا", "نغلق ونُبلّغ"],
          cx = 320,
          cy = 230,
          R = 165;
        el(
          "circle",
          {
            cx,
            cy,
            r: R,
            fill: "none",
            stroke: "var(--track)",
            "stroke-width": 30,
          },
          g,
        );
        el(
          "circle",
          {
            cx,
            cy,
            r: R,
            fill: "none",
            stroke: "var(--gold-hi)",
            "stroke-width": 3,
            "stroke-dasharray": "16 14",
            class: "spin",
          },
          g,
        );
        names.forEach((n, i) => {
          const a = -Math.PI / 2 - (i * 2 * Math.PI) / 5,
            x = cx + R * Math.cos(a),
            y = cy + R * Math.sin(a),
            n1 = el(
              "g",
              {
                class: "pop",
              },
              g,
            );
          el(
            "circle",
            {
              cx: x,
              cy: y,
              r: 46,
              fill: "#35594f",
              stroke: "#B99C16",
              "stroke-width": 3,
            },
            n1,
          );
          const t = el(
            "text",
            {
              x,
              y: y - 4,
              "text-anchor": "middle",
              "font-size": 26,
              "font-weight": 900,
              fill: "#f0d968",
            },
            n1,
          );
          t.textContent = i + 1;
          const w = n.split(" ");
          const t2 = el(
            "text",
            {
              x,
              y: y + 19,
              "text-anchor": "middle",
              "font-size": 13.5,
              "font-weight": 700,
              fill: "#fff",
            },
            n1,
          );
          t2.textContent = n;
        });
        const c1 = el(
          "text",
          {
            x: cx,
            y: cy - 6,
            "text-anchor": "middle",
            "font-size": 30,
            "font-weight": 900,
            fill: "var(--ink)",
          },
          g,
        );
        c1.textContent = "دورة";
        const c2 = el(
          "text",
          {
            x: cx,
            y: cy + 30,
            "text-anchor": "middle",
            "font-size": 30,
            "font-weight": 900,
            fill: "var(--gold-hi)",
          },
          g,
        );
        c2.textContent = "مغلقة";
      }
      deck.loop("#loopA .spin", {
        rotation: -360,
        svgOrigin: "320 230",
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    },
  };
});
