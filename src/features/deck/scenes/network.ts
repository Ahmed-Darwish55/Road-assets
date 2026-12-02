// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «network» — الطرق… والكاميرات والعدادات
 * Reads from the project JSON: roads
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, el, ic, still } = deck;
  const { roads: ROADS } = deck.data;
  /* 2 network */
  const MAPD = deck.assets.map;
  deck.MAPD = MAPD;
  const smooth = (pts) => {
    if (pts.length < 3) return "M" + pts.map((p) => p.join(" ")).join("L");
    let d = "M" + pts[0].join(" ");
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i],
        p1 = pts[i],
        p2 = pts[i + 1],
        p3 = pts[i + 2] || p2,
        k = 0.18;
      d += `C${(p1[0] + (p2[0] - p0[0]) * k).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) * k).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * k).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) * k).toFixed(1)} ${p2[0]} ${p2[1]}`;
    }
    return d;
  };
  deck.smooth = smooth;
  return {
    html: `<div class="netw">
 <div class="netc"><div class="nst">${[
   [3854, "طريقًا", "#f3f1e8", "road"],
   [138, "كاميرا مراقبة", "#8fd6c2", "cam"],
   [344, "عدّادًا مروريًا", "#e3c64a", "bars"],
 ]
   .map(
     (t) => `<div class="pop"><span class="nsi" style="--k:${t[2]}">${ic(t[3])}</span><b data-n="${t[0]}">0</b><span>${t[1]}</span></div>`,
   )
   .join("")}</div>
  <div class="wall pop"><div class="shields">${ROADS.map((r, i) => {
    const vx = 24 + ((i * 37) % 48),
      sky = ["#24382f", "#2a3f38", "#3a3a2a", "#26332f", "#33302a", "#1f3d3a"][i % 6],
      d = (1.1 + ((i * 7) % 9) / 10).toFixed(1);
    return `<button class="shield cam" data-i="${i}" aria-pressed="${i == 4}" aria-label="الطريق ${r[0]}"><svg viewBox="0 0 96 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="96" height="26" fill="${sky}"/><rect y="24" width="96" height="36" fill="#18211e"/><path d="M0 26Q${20 + ((i * 5) % 30)} ${14 + (i % 5)} ${40 + ((i * 3) % 20)} 22T96 ${18 + (i % 6)}V26Z" fill="rgba(0,0,0,.28)"/><path d="M${vx - 3} 24L${vx + 3} 24L92 60H4Z" fill="#2c3633"/><path d="M${vx - 3} 24L4 60M${vx + 3} 24L92 60" stroke="#B99C16" stroke-width="1"/><path class="cdash" style="animation-duration:${d}s" d="M${vx} 25L48 60" stroke="#f3f1e8" stroke-opacity=".8" stroke-width="1.6" stroke-dasharray="3 6"/>${i % 3 ? `<g class="ccar" style="animation-duration:${(+d * 2.6).toFixed(1)}s;animation-delay:-${i % 4}s"><rect x="${vx + (i % 2 ? 4 : -12)}" y="30" width="8" height="5" rx="1.5" fill="#dfe5e7"/><rect x="${vx + (i % 2 ? 4 : -12)}" y="33" width="8" height="2" fill="#e0564a"/></g>` : ""}</svg><i></i><b>${r[0]}</b></button>`;
  }).join("")}</div></div>
  <div class="board pop"><b id="rdN">40</b><span id="rdT">${ROADS[4][1]
    .split(" – ")
    .map((n) => `<i>${n}</i>`)
    .join("")}</span></div></div>
 <svg id="kmap" viewBox="-6 -6 ${MAPD.w + 12} ${MAPD.h + 12}" aria-hidden="true"></svg></div>`,
    on: (tl, sc) => {
      const g = $("#kmap", sc),
        C = MAPD.cities;
      if (!g.dataset.b) {
        g.dataset.b = 1;
        const gr = el(
          "g",
          {
            id: "kreg",
          },
          g,
        );
        MAPD.regions.forEach((d) =>
          el(
            "path",
            {
              d,
              fill: "var(--panel)",
              stroke: "rgba(var(--ink-rgb),0.38)",
              "stroke-width": 1,
              "stroke-linejoin": "round",
            },
            gr,
          ),
        );
        el(
          "path",
          {
            id: "kbor",
            d: MAPD.border,
            fill: "none",
            stroke: "var(--gold-hi)",
            "stroke-width": 1.8,
            "stroke-linejoin": "round",
            "stroke-opacity": 0.8,
          },
          g,
        );
        const rr = el(
            "g",
            {
              id: "krts",
            },
            g,
          ),
          dd = el(
            "g",
            {
              id: "kdots",
            },
            g,
          );
        let seed = 7;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        const paths = [];
        ROADS.forEach((r, i) => {
          const pts = MAPD.routes[r[0]].map((n) => C[n]);
          const pa = el(
            "path",
            {
              class: "krt",
              id: "krt" + i,
              d: smooth(pts),
              fill: "none",
              stroke: "var(--ink)",
              "stroke-opacity": 0.5,
              "stroke-width": 2.4,
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
            },
            rr,
          );
          paths.push(pa);
        });
        const lens = paths.map((p) => p.getTotalLength()),
          tot = lens.reduce((a, b) => a + b, 0);
        [
          [344, "#e3c64a", 1.5, "kcn"],
          [138, "#8fd6c2", 2, "kcm"],
        ].forEach(([n, c, r, cls]) => {
          let left = n;
          paths.forEach((p, i) => {
            const k = i == paths.length - 1 ? left : Math.max(1, Math.round((n * lens[i]) / tot));
            left -= k;
            for (let j = 0; j < Math.max(0, k); j++) {
              const q = p.getPointAtLength(rnd() * lens[i]);
              el(
                "circle",
                {
                  class: cls,
                  cx: (q.x + (rnd() - 0.5) * 7).toFixed(1),
                  cy: (q.y + (rnd() - 0.5) * 7).toFixed(1),
                  r,
                  fill: c,
                },
                dd,
              );
            }
          });
        });
        el(
          "path",
          {
            id: "ksel",
            fill: "none",
            stroke: "#e3c64a",
            "stroke-width": 5.5,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            style: "filter:drop-shadow(0 0 6px rgba(227,198,74,.7))",
          },
          g,
        );
        const gl = el(
          "g",
          {
            id: "klab",
          },
          g,
        );
        el(
          "circle",
          {
            id: "kpk",
            r: 6,
            fill: "#fff",
            stroke: "#e3c64a",
            "stroke-width": 3,
          },
          g,
        );
      }
      let run = null;
      const pick = (i, anim = true) => {
        $$(".shield", sc).forEach((x, k) => x.setAttribute("aria-pressed", k == i));
        const r = ROADS[i];
        $("#rdN").textContent = r[0];
        $("#rdT").innerHTML = r[1]
          .split(" – ")
          .map((n) => `<i>${n}</i>`)
          .join("");
        const src = $("#krt" + i),
          sel = $("#ksel"),
          L = src.getTotalLength();
        sel.setAttribute("d", src.getAttribute("d"));
        $$(".krt", sc).forEach((p, k) => p.setAttribute("stroke-opacity", k == i ? 0 : 0.28));
        const names = MAPD.routes[r[0]],
          gl = $("#klab");
        gl.innerHTML = "";
        names.forEach((n, k) => {
          const [x, y] = C[n],
            end = k == 0 || k == names.length - 1;
          el(
            "circle",
            {
              cx: x,
              cy: y,
              r: end ? 5.5 : 3.5,
              fill: end ? "#e3c64a" : "var(--bgs)",
              stroke: "#e3c64a",
              "stroke-width": 2,
            },
            gl,
          );
          if (end) {
            const t = el(
              "text",
              {
                x,
                y: y + (y < 60 ? 24 : -12),
                "text-anchor": "middle",
                "font-size": 15,
                "font-weight": 900,
                fill: "var(--ink)",
                style: "paint-order:stroke;stroke:var(--bgs);stroke-width:5px;stroke-linejoin:round",
              },
              gl,
            );
            t.textContent = n;
          }
        });
        if (run) run.kill();
        const o = {
            t: 0,
          },
          pk = $("#kpk"),
          put = () => {
            const q = src.getPointAtLength(o.t * L);
            pk.setAttribute("cx", q.x);
            pk.setAttribute("cy", q.y);
          };
        put();
        if (!still) {
          if (anim) {
            gsap.fromTo(
              sel,
              {
                strokeDasharray: L + 1,
                strokeDashoffset: L + 1,
              },
              {
                strokeDashoffset: 0,
                duration: 0.9,
                ease: "power2.inOut",
              },
            );
            gsap.fromTo(
              ".board",
              {
                scale: 0.96,
              },
              {
                scale: 1,
                duration: 0.4,
                ease: "back.out(2.5)",
              },
            );
          }
          run = gsap.to(o, {
            t: 1,
            duration: Math.max(1.6, L / 120),
            ease: "none",
            repeat: -1,
            repeatDelay: 0.4,
            onUpdate: put,
          });
          deck.loops.push(run);
        }
      };
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $(".shields", sc).addEventListener("click", (e) => {
          const b = e.target.closest(".shield");
          if (b) pick(+b.dataset.i);
        });
      }
      $$(".krt", sc).forEach((p) => {
        const l = p.getTotalLength();
        gsap.set(p, {
          strokeDasharray: l + 1,
          strokeDashoffset: l + 1,
          strokeOpacity: 0.5,
        });
      });
      gsap.set("#ksel,#klab,#kpk", {
        opacity: 0,
      });
      tl.from(
        "#kreg path",
        {
          opacity: 0,
          scale: 0.92,
          transformOrigin: "50% 50%",
          duration: 0.5,
          stagger: 0.04,
          ease: "power2.out",
        },
        0.3,
      )
        .from(
          "#kbor",
          {
            opacity: 0,
            duration: 0.6,
          },
          0.8,
        )
        .to(
          $$(".krt", sc),
          {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.09,
            ease: "power2.inOut",
          },
          1.1,
        )
        .from(
          "#kdots circle",
          {
            opacity: 0,
            duration: 0.5,
            stagger: {
              amount: 1.2,
              from: "random",
            },
          },
          1.6,
        )
        .add(() => {
          $$(".krt", sc).forEach((p) =>
            gsap.set(p, {
              clearProps: "strokeDasharray,strokeDashoffset",
            }),
          );
          gsap.set("#ksel,#klab,#kpk", {
            opacity: 1,
          });
          pick(4);
        }, 3.7);
      deck.loop("#kdots .kcm", {
        opacity: 0.35,
        duration: 1.1,
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.05,
          from: "random",
        },
      });
    },
  };
});
