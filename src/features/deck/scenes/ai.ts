// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «ai» — ليس محادثة… بل ذكاء تشغيلي
 * Reads from the project JSON: aiQuestion, roads
 * The launch button opens the «cop» app through deck.openApp (engine/runtime/apps).
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, MAPD, el, hb, ic, smooth, still } = deck;
  const { aiQuestion, roads: ROADS } = deck.data;
  /* the question typewriter's interval id — kept on the deck context, never at module scope */
  deck.typer = undefined;
  /* 25 AI */
  return {
    html: `<div class="ai"><div><div class="vs"><div class="card pop">${hb("chat", "محادثة عادية")}<p>تسأل، فتحصل على نص.</p></div><div class="card op pop">${hb("spark", "ذكاء تشغيلي")}<p>يفهم السؤال، يصل إلى بيانات المركز، يحلّل مكانيًا، ويعرض النتيجة على الخريطة مع تقرير.</p></div></div>
 <div class="pledge pop"><span class="pli">${ic("lock")}</span>كل ما تمّ وما سيتمّ يجري <span>داخل مركز التحكم</span><br>دون اعتماد على أي جهة خارجية · <span>والملكية للهيئة</span></div>
 <div class="aiacts"><button class="btn" id="aiCop">${ic("cop")}<span>الصورة التشغيلية المشتركة</span></button></div></div>
 <div class="console pop"><div class="q" id="q"></div>
  <div class="aist">${[
    ["chat", "فهم السؤال"],
    ["db", "الوصول للبيانات"],
    ["search", "التحليل"],
    ["map", "إظهار النتيجة"],
  ]
    .map((x, i) => `<div class="stp" data-i="${i}"><i>${ic(x[0])}</i><b>0${i + 1}</b><span>${x[1]}</span></div>`)
    .join("")}<u class="aibar"><u></u></u></div>
  <div class="res"><svg id="aimap" viewBox="-6 -6 ${MAPD.w + 12} ${MAPD.h + 12}" aria-hidden="true"></svg></div></div></div>`,
    on: (tl, sc) => {
      const q = $("#q"),
        g = $("#aimap", sc),
        RG = 12,
        KEYS = ["الأعلى في الحوادث", "فترة محددة", "منطقة معيّنة"],
        C = MAPD.cities,
        stp = $$(".stp", sc),
        bar = $(".aibar u", sc);
      if (!g.dataset.b) {
        g.dataset.b = 1;
        $("#aiCop", sc).addEventListener("click", () => deck.openApp("cop"), false);
        const df = el("defs", {}, g),
          cp = el(
            "clipPath",
            {
              id: "aiclip",
            },
            df,
          );
        el(
          "path",
          {
            d: MAPD.regions[RG],
          },
          cp,
        );
        const lg = el(
          "linearGradient",
          {
            id: "aiscan",
            x1: 0,
            y1: 0,
            x2: 1,
            y2: 0,
          },
          df,
        );
        [
          [0, 0],
          [0.8, 0.0],
          [1, 0.55],
        ].forEach((q) =>
          el(
            "stop",
            {
              offset: q[0],
              "stop-color": "#8fe0c6",
              "stop-opacity": q[1],
            },
            lg,
          ),
        );
        const gr = el(
          "g",
          {
            id: "aireg",
          },
          g,
        );
        MAPD.regions.forEach((d, k) =>
          el(
            "path",
            {
              d,
              class: "air" + (k == RG ? " sel" : ""),
            },
            gr,
          ),
        );
        el(
          "path",
          {
            d: MAPD.border,
            class: "aibor",
          },
          g,
        );
        const rr = el(
            "g",
            {
              id: "airts",
            },
            g,
          ),
          ps = ROADS.map((r) =>
            el(
              "path",
              {
                class: "airt",
                d: smooth(MAPD.routes[r[0]].map((n) => C[n])),
              },
              rr,
            ),
          );
        const reg = $(".air.sel", g),
          inside = ps.map((p) => {
            const L = p.getTotalLength(),
              pts = [];
            for (let k = 0; k <= 60; k++) {
              const pt = p.getPointAtLength((L * k) / 60);
              if (reg.isPointInFill(new DOMPoint(pt.x, pt.y))) pts.push(pt);
            }
            return pts;
          });
        const span = (pts) => (pts.length < 2 ? 0 : Math.hypot(pts[pts.length - 1].x - pts[0].x, pts[pts.length - 1].y - pts[0].y)),
          top = inside
            .map((pts, i) => [span(pts), i])
            .sort((x, y) => y[0] - x[0])
            .slice(0, 3)
            .map((x) => x[1]);
        const cl = el(
          "g",
          {
            "clip-path": "url(#aiclip)",
          },
          g,
        );
        el(
          "rect",
          {
            id: "aisw",
            x: 200,
            y: 150,
            width: 70,
            height: 300,
            fill: "url(#aiscan)",
          },
          cl,
        );
        const dg = el(
          "g",
          {
            id: "aidots",
          },
          cl,
        );
        let seed = 3;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        inside.forEach((pts, i) =>
          pts.forEach((pt, k) => {
            const n = top.includes(i) ? (k % 2 ? 3 : 2) : k % 3 ? 0 : 1;
            for (let j = 0; j < n; j++)
              el(
                "circle",
                {
                  class: "aidot",
                  cx: (pt.x + (rnd() - 0.5) * 9).toFixed(1),
                  cy: (pt.y + (rnd() - 0.5) * 9).toFixed(1),
                  r: 1.5,
                },
                dg,
              );
          }),
        );
        const hg = el(
            "g",
            {
              "clip-path": "url(#aiclip)",
            },
            g,
          ),
          bg = el(
            "g",
            {
              id: "aibad",
            },
            g,
          );
        top.forEach((i, k) => {
          el(
            "path",
            {
              class: "aihg h" + k,
              d: ps[i].getAttribute("d"),
            },
            hg,
          );
          el(
            "path",
            {
              class: "aih h" + k,
              d: ps[i].getAttribute("d"),
            },
            hg,
          );
          const m = inside[i][Math.floor(inside[i].length * [0.5, 0.3, 0.7][k])],
            b = el(
              "g",
              {
                class: "aib h" + k,
                transform: `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`,
              },
              bg,
            );
          el(
            "circle",
            {
              r: 9.5,
            },
            b,
          );
          const t = el(
            "text",
            {
              y: 4,
              "text-anchor": "middle",
            },
            b,
          );
          t.textContent = k + 1;
        });
        el(
          "path",
          {
            d: MAPD.regions[RG],
            class: "airsel",
          },
          g,
        );
      }
      q.innerHTML = "";
      stp.forEach((s) => s.classList.remove("lit", "done"));
      const hs = $$(".aih", g),
        hgs = $$(".aihg", g);
      hs.concat(hgs).forEach((p) => {
        const L = p.getTotalLength();
        gsap.set(p, {
          strokeDasharray: L,
          strokeDashoffset: L,
          opacity: 0,
        });
      });
      const VB = {
          x: -6,
          y: -6,
          w: MAPD.w + 12,
          h: MAPD.h + 12,
        },
        setVB = () => g.setAttribute("viewBox", `${VB.x} ${VB.y} ${VB.w} ${VB.h}`);
      setVB();
      gsap.set("#aidots .aidot,.aib", {
        opacity: 0,
        scale: 0,
        transformOrigin: "50% 50%",
      });
      gsap.set("#aisw", {
        opacity: 0,
        attr: {
          x: 190,
        },
      });
      gsap.set(".airsel", {
        opacity: 0,
      });
      gsap.set(bar, {
        scaleX: 0,
      });
      $(".air.sel", g).classList.remove("on");
      const step = (i) => {
        stp.forEach((s, k) => {
          s.classList.toggle("lit", k === i);
          s.classList.toggle("done", k < i);
        });
        gsap.to(bar, {
          scaleX: (i + 0.5) / 4,
          duration: 0.6,
          ease: "power2.out",
        });
      };
      const T0 = still ? 1.2 : 3.7;
      tl.add(() => {
        let i = 0;
        clearInterval(deck.typer);
        deck.typer = deck.setInterval(
          () => {
            q.textContent = aiQuestion.slice(0, ++i);
            if (i >= aiQuestion.length) clearInterval(deck.typer);
          },
          still ? 0 : 38,
        );
      }, 1)
        /* 1 · it understands the question: the three things it must resolve light up */ .add(() => {
          clearInterval(deck.typer);
          let h = aiQuestion;
          KEYS.forEach((k) => (h = h.replace(k, `<mark>${k}</mark>`)));
          q.innerHTML = h;
          step(0);
          gsap.from($$("mark", q), {
            backgroundSize: "0% 100%",
            duration: 0.5,
            stagger: 0.25,
            ease: "power2.out",
          });
        }, T0)
        /* 2 · it reaches the data: the region is found on the Kingdom's map and the view moves to it */ .add(() => {
          step(1);
          $(".air.sel", g).classList.add("on");
        }, T0 + 1.4)
        .to(
          ".airsel",
          {
            opacity: 1,
            duration: 0.5,
          },
          T0 + 1.4,
        )
        .to(
          VB,
          {
            x: 2,
            y: 128,
            w: 640,
            h: 340,
            duration: 1.3,
            ease: "power3.inOut",
            onUpdate: setVB,
          },
          T0 + 1.6,
        )
        .to(
          "#aidots .aidot",
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            stagger: {
              amount: 1,
            },
            ease: "back.out(3)",
          },
          T0 + 2.2,
        )
        /* 3 · it analyses: a sweep passes over the region */ .add(() => step(2), T0 + 3.4)
        .to(
          "#aisw",
          {
            opacity: 1,
            duration: 0.2,
          },
          T0 + 3.4,
        )
        .to(
          "#aisw",
          {
            attr: {
              x: 440,
            },
            duration: 1.5,
            ease: "power1.inOut",
          },
          T0 + 3.4,
        )
        .to(
          "#aisw",
          {
            opacity: 0,
            duration: 0.3,
          },
          T0 + 4.7,
        )
        /* 4 · it shows the result: the top roads are drawn on the map, in order */ .add(() => step(3), T0 + 5)
        .to(
          "#aidots .aidot",
          {
            opacity: 0.35,
            duration: 0.5,
          },
          T0 + 5,
        )
        .set(
          hs.concat(hgs),
          {
            opacity: 1,
          },
          T0 + 5.1,
        )
        .to(
          hs,
          {
            strokeDashoffset: 0,
            duration: 1,
            ease: "power2.inOut",
            stagger: 0.55,
          },
          T0 + 5.1,
        )
        .to(
          hgs,
          {
            strokeDashoffset: 0,
            duration: 1,
            ease: "power2.inOut",
            stagger: 0.55,
          },
          T0 + 5.1,
        )
        .to(
          $$(".aib", g),
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(3)",
            stagger: 0.55,
          },
          T0 + 5.7,
        )
        .add(() => {
          stp.forEach((s) => {
            s.classList.remove("lit");
            s.classList.add("done");
          });
          gsap.to(bar, {
            scaleX: 1,
            duration: 0.5,
          });
        }, T0 + 7.4)
        .add(
          () =>
            deck.loop(hgs, {
              strokeOpacity: 0.15,
              duration: 1,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
              stagger: 0.25,
            }),
          T0 + 7.4,
        );
    },
  };
});
