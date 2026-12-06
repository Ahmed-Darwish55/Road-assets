// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «closed-loop» — مسح ← تقييم ← صيانة… ثم يعود التحديث إلى السجل
 * Reads from the project JSON: closedLoop
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, LOOP_I, el, hb, ic } = deck;
  const { closedLoop } = deck.data;
  /* 17 closed loop · v86: one ring with seven clear stops; the three things that feed it hang off the stops they feed, no cards */
  return {
    html: `<div class="lp2"><svg id="loopB" viewBox="0 0 1354 540"></svg>
 <div class="lpf f1 rise">${hb("truck", "معدات المسح")}<div class="lpeq">${[
   ["scan", "تشققات بالليزر"],
   ["wave", "الوعورة"],
   ["tire", "الاحتكاك"],
   ["radar", "رادار أرضي"],
   ["deflect", "قياس الانحراف"],
 ]
   .map((x) => `<span><i>${ic(x[0])}</i>${x[1]}</span>`)
   .join("")}</div></div>
 <div class="lpf f2 rise">${hb("gauge", "مؤشر حالة الرصف")}<div class="lpbar"><div class="grow" style="flex:50;background:#e3c64a">الوعورة 50٪</div><div class="grow" style="flex:25;background:#B99C16">التخدد 25٪</div><div class="grow" style="flex:25;background:#A39383">التشقق 25٪</div></div></div>
 <div class="lpf f3 rise">${hb("shield", "السلامة تغذّي الأولويات")}<p>الحوادث والنقاط السوداء والمخاطر تدخل في ترتيب المعالجات.</p></div>
 <button class="btn pop" id="goPav">${ic("road")}<span>افتح الأصول وحالتها</span></button></div>`,
    on: (tl, sc) => {
      const g = $("#loopB", sc),
        cx = 1010,
        cy = 272,
        R = 178,
        FY = [118, 292, 424];
      if (!g.dataset.b) {
        g.dataset.b = 1;
        $("#goPav").addEventListener("click", () => deck.openApp("pavement"), false);
        el(
          "circle",
          {
            cx,
            cy,
            r: R,
            fill: "none",
            stroke: "var(--gold)",
            "stroke-width": 34,
            "stroke-opacity": 0.9,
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
            stroke: "#1b2522",
            "stroke-width": 29,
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
            stroke: "#f3f1e8",
            "stroke-opacity": 0.6,
            "stroke-width": 2.4,
            "stroke-dasharray": "14 12",
            class: "spin",
          },
          g,
        );
        const cg = el(
          "g",
          {
            id: "lpCon",
          },
          g,
        );
        closedLoop.forEach((n, i) => {
          const a = -Math.PI / 2 - (i * 2 * Math.PI) / closedLoop.length,
            x = cx + R * Math.cos(a),
            y = cy + R * Math.sin(a),
            reg = i == 0 || i == 6,
            left = i >= 1 && i <= 3,
            top = i == 0,
            n1 = el(
              "g",
              {
                class: "lpn pop",
              },
              g,
            );
          el(
            "circle",
            {
              cx: x,
              cy: y,
              r: 29,
              fill: reg ? "#4D7F71" : "var(--bgs)",
              stroke: "var(--gold-hi)",
              "stroke-width": 3,
            },
            n1,
          );
          n1.insertAdjacentHTML("beforeend", AIC(LOOP_I[i], x, y, reg ? "#fff" : "var(--gold-hi)", 1.05, 2));
          const low = i == 3 || i == 4 ? 14 : 0,
            num = el(
              "text",
              {
                x: top ? x : left ? x - 46 : x + 46,
                y: top ? y - 62 : y - 9 + low,
                "text-anchor": top ? "middle" : left ? "end" : "start",
                class: "lpnum",
                style: "direction:ltr",
              },
              n1,
            );
          num.textContent = "0" + (i + 1);
          const t = el(
            "text",
            {
              x: top ? x : left ? x - 46 : x + 46,
              y: top ? y - 40 : y + 15 + low,
              "text-anchor": top ? "middle" : left ? "end" : "start",
              class: "lpt",
              style: "direction:ltr",
            },
            n1,
          );
          t.textContent = n;
          if (left) {
            /* v168 · each side note sits on the same line as its station, and one straight lead joins them: a dot at the note, a small ring at the station */ const tw =
                t.getComputedTextLength() || n.length * 11,
              x0 = x - 46 - tw - 16,
              yy = y + 8 + low,
              xe = 626,
              f = $(".lpf.f" + i, sc);
            if (f) f.style.top = `calc(${yy.toFixed(1)} / 540 * 100% - 17px)`;
            el(
              "path",
              {
                class: "lpc",
                d: `M${xe} ${yy}H${x0}`,
              },
              cg,
            );
            el(
              "circle",
              {
                class: "lpce",
                cx: xe,
                cy: yy,
                r: 5,
              },
              cg,
            );
            el(
              "circle",
              {
                class: "lpcr",
                cx: x0,
                cy: yy,
                r: 4.5,
              },
              cg,
            );
          }
        });
        const c1 = el(
          "text",
          {
            x: cx,
            y: cy - 2,
            "text-anchor": "middle",
            "font-size": 27,
            "font-weight": 900,
            fill: "var(--ink)",
          },
          g,
        );
        c1.textContent = "سجل الأصول";
        const c2 = el(
          "text",
          {
            x: cx,
            y: cy + 30,
            "text-anchor": "middle",
            "font-size": 18,
            "font-weight": 700,
            fill: "var(--gold-hi)",
          },
          g,
        );
        c2.textContent = "المرجع الواحد";
        const car = el(
          "g",
          {
            id: "lpCar",
          },
          g,
        );
        el(
          "circle",
          {
            r: 9,
            fill: "#e3c64a",
          },
          car,
        );
        el(
          "circle",
          {
            r: 15,
            fill: "none",
            stroke: "#e3c64a",
            "stroke-opacity": 0.4,
            "stroke-width": 2,
          },
          car,
        );
      }
      const cs = $$(".lpc", g);
      cs.forEach((p) => {
        const L = p.getTotalLength();
        gsap.set(p, {
          strokeDasharray: L,
          strokeDashoffset: L,
        });
      });
      tl.to(
        cs,
        {
          strokeDashoffset: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.25,
        },
        1.1,
      ).from(
        $$(".lpce", g),
        {
          scale: 0,
          transformOrigin: "50% 50%",
          duration: 0.4,
          ease: "back.out(3)",
          stagger: 0.25,
        },
        1.6,
      );
      deck.loop("#loopB .spin", {
        rotation: -360,
        svgOrigin: cx + " " + cy,
        duration: 36,
        ease: "none",
        repeat: -1,
      });
      const o = {
          a: -90,
        },
        car = $("#lpCar", g),
        put = () => {
          const r = (o.a * Math.PI) / 180;
          car.setAttribute("transform", `translate(${cx + R * Math.cos(r)} ${cy + R * Math.sin(r)})`);
        };
      put();
      deck.loop(o, {
        a: -450,
        duration: 14,
        ease: "none",
        repeat: -1,
        onUpdate: put,
      });
    },
  };
});
