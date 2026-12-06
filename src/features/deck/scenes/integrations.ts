// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «integrations» — نقاط التكامل… ما تمّ ربطه بالمنصة
 * Reads from the project JSON: integrations
 * The core disc carries the shared geospatial glyph (deck.gisIn 'geom' + deck.gisTx); the GIS base
 * under it and the «منصة جيومكانية» tag are drawing labels of this illustration, so they stay in code.
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, IG_I, el, gisIn, gisTx, still } = deck;
  const { integrations } = deck.data;
  /* 12 integrations · v117: an orbit (مدار) — the platform is the glowing core, the completed integrations sit on one orbit around it and feed it with light */
  return {
    html: (() => {
      const D = integrations.map((x, i) => [x[0], IG_I[i], x[1]]).filter((x) => x[2] == "done"),
        C = [677, 262],
        RX = 540,
        RY = 186,
        AN = [-152, -116, -64, -28, 28, 64, 116, 152];
      /* v161 · back to the fixed orbit (nothing here depends on the screen any more); the two nodes above and the two below stand a little further from the middle so the geospatial tag and the GIS base have room */
      return `<svg id="igs" viewBox="0 0 1354 524" style="width:100%;height:100%;overflow:visible"><defs><radialGradient id="igG"><stop offset="0" stop-color="#e3c64a" stop-opacity=".42"/><stop offset=".5" stop-color="#4D7F71" stop-opacity=".2"/><stop offset="1" stop-color="#4D7F71" stop-opacity="0"/></radialGradient><radialGradient id="igCore" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#77b3a0"/><stop offset="1" stop-color="#2f594c"/></radialGradient></defs>
 <ellipse cx="${C[0]}" cy="${C[1]}" rx="330" ry="230" fill="url(#igG)" id="igGlow"/>
 <ellipse class="igorb o2" cx="${C[0]}" cy="${C[1]}" rx="${RX * 0.62}" ry="${RY * 0.62}"/><ellipse class="igorb" id="igOrb" pathLength="1" cx="${C[0]}" cy="${C[1]}" rx="${RX}" ry="${RY}"/>
 ${D.map((x, i) => {
   const a = (AN[i] * Math.PI) / 180,
     px = C[0] + Math.cos(a) * RX,
     py = C[1] + Math.sin(a) * RY,
     mx = (px + C[0]) / 2,
     my = (py + C[1]) / 2 + (py < C[1] ? -46 : 46);
   return `<path class="igbm" d="M${px.toFixed(1)} ${py.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${C[0]} ${C[1]}"/>`;
 }).join("")}
 <g id="igPulse"></g>
 <g id="igHub"><circle class="igring" cx="${C[0]}" cy="${C[1]}" r="96"/><circle class="igring" cx="${C[0]}" cy="${C[1]}" r="96"/><circle cx="${C[0]}" cy="${C[1]}" r="92" fill="url(#igCore)" stroke="#e3c64a" stroke-width="4"/>${gisIn(C[0], C[1], 90, "geom")}${gisTx(C[0], C[1], 90)}</g>
 <!-- v147 · where the assets come from: the GIS base under the platform, feeding it upward; and what the platform is -->
 <g id="igGis"><path class="iggb" d="M${C[0]} 400V356"/><path class="iggf" d="M${C[0]} 400V356"/>
  <path class="iggl" d="M${C[0]} 419L${C[0] + 84} 446L${C[0]} 473L${C[0] - 84} 446Z"/><path class="iggl" d="M${C[0]} 405L${C[0] + 84} 432L${C[0]} 459L${C[0] - 84} 432Z"/><path class="iggt" d="M${C[0]} 391L${C[0] + 84} 418L${C[0]} 445L${C[0] - 84} 418Z"/>
  <path class="iggr" d="M${C[0] - 46} 420L${C[0] - 14} 411L${C[0] + 8} 424L${C[0] + 44} 414"/><path class="iggr" d="M${C[0] - 10} 432L${C[0] + 2} 404"/>
  ${[
    [-46, 420],
    [-14, 411],
    [8, 424],
    [44, 414],
  ]
    .map((q) => `<circle class="iggn" cx="${C[0] + q[0]}" cy="${q[1]}" r="3.2"/>`)
    .join("")}
  <g transform="translate(${C[0] + 22} 406)"><path d="M0 0c-6-7-6-13 0-13s6 6 0 13z" fill="#f0d968" stroke="#16231f" stroke-width="1"/><circle cy="-8" r="1.8" fill="#16231f"/></g>
  <text id="igMsg" x="${C[0]}" y="496" text-anchor="middle" font-size="18.5" font-weight="800" fill="var(--ink)"><tspan id="igMsgT"></tspan><tspan id="igMsgG" fill="var(--gold-hi)" font-weight="900" dx="-6"> GIS</tspan><tspan id="igCar" fill="var(--gold-hi)">▍</tspan></text></g>
 <g id="igGeo"><rect class="iggp" x="${C[0] - 104}" y="100" width="208" height="38" rx="19"/>${AIC("map", C[0] + 80, 119, "var(--gold-hi)", 0.78)}<text x="${C[0] + 62}" y="125.500" text-anchor="start" font-size="18" font-weight="800" fill="var(--ink)">منصة جيومكانية</text></g>
 ${D.map((x, i) => {
   const a = (AN[i] * Math.PI) / 180,
     px = C[0] + Math.cos(a) * RX,
     py = C[1] + Math.sin(a) * RY,
     up = py < C[1];
   return `<g class="ign"><circle class="ignh" cx="${px}" cy="${py}" r="46"/><circle class="ignc" cx="${px}" cy="${py}" r="36"/>${AIC(x[1], px, py, "var(--gold-hi)", 1.3, 1.8)}<circle class="igok" cx="${px + 27}" cy="${py - 27}" r="12"/><path class="igokc" d="M${px + 21.5} ${py - 27}l4 4 7-8"/><text x="${px}" y="${up ? py - 56 : py + 72}" text-anchor="middle" font-size="21.5" font-weight="900" fill="var(--ink)">${x[0]}</text></g>`;
 }).join("")}</svg>`;
    })(),
    on: (tl, sc) => {
      const g = $("#igs", sc),
        ns = $$(".ign", sc),
        bs = $$(".igbm", sc),
        pg = $("#igPulse", sc),
        rg = $$(".igring", sc);
      pg.innerHTML = "";
      deck.loop($(".iggf", sc), {
        strokeDashoffset: -22,
        duration: 0.9,
        ease: "none",
        repeat: -1,
      });
      bs.forEach((p) => {
        const L = p.getTotalLength();
        p._L = L;
        gsap.set(p, {
          strokeDasharray: L,
          strokeDashoffset: L,
        });
      });
      gsap.set(rg, {
        scale: 1,
        opacity: 0,
        transformOrigin: "50% 50%",
      });
      tl.from(
        "#igGlow",
        {
          opacity: 0,
          scale: 0.4,
          transformOrigin: "50% 50%",
          duration: 1.4,
          ease: "power2.out",
        },
        0.2,
      )
        .from(
          "#igHub",
          {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.9,
            ease: "elastic.out(1,.55)",
          },
          0.4,
        )
        .fromTo(
          "#igOrb",
          {
            strokeDasharray: 1,
            strokeDashoffset: 1,
          },
          {
            strokeDashoffset: 0,
            duration: 1.3,
            ease: "power2.inOut",
          },
          0.8,
        )
        .from(
          ".igorb.o2",
          {
            opacity: 0,
            duration: 0.8,
          },
          1.2,
        )
        .from(
          "#igGis",
          {
            opacity: 0,
            y: 24,
            duration: 0.7,
            ease: "power3.out",
          },
          0.9,
        )
        .add(() => {
          /* the line under the GIS base writes itself, like a message arriving */
          const T = "بيانات الأصول من",
            msgT = $("#igMsgT", sc),
            msgG = $("#igMsgG", sc),
            msgC = $("#igCar", sc);
          if (still) {
            msgT.textContent = T;
            msgG.style.opacity = 1;
            msgC.style.display = "none";
            return;
          }
          msgT.textContent = "";
          msgG.style.opacity = 0;
          msgC.style.display = "";
          const o = {
            n: 0,
          };
          gsap.to(o, {
            n: T.length,
            duration: 1.1,
            ease: "none",
            onUpdate() {
              msgT.textContent = T.slice(0, Math.round(o.n));
            },
            onComplete() {
              gsap.to(msgG, {
                opacity: 1,
                duration: 0.3,
              });
              deck.loop(msgC, {
                opacity: 0,
                duration: 0.5,
                yoyo: true,
                repeat: -1,
              });
            },
          });
        }, 1.7)
        .from(
          "#igGeo",
          {
            opacity: 0,
            y: -12,
            duration: 0.5,
            ease: "power2.out",
          },
          1.1,
        )
        .from(
          ns,
          {
            scale: 0,
            opacity: 0,
            transformOrigin: "50% 50%",
            duration: 0.6,
            ease: "back.out(2.2)",
            stagger: 0.14,
          },
          1.3,
        )
        .to(
          bs,
          {
            strokeDashoffset: 0,
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.14,
          },
          1.6,
        )
        .add(() => {
          gsap.set("#igOrb", {
            strokeDasharray: ".004 .012",
            strokeDashoffset: 0,
          });
          /* light keeps travelling from every integration into the core, and the core answers with a ripple */
          bs.forEach((p, i) => {
            const d = el(
                "circle",
                {
                  r: 4.5,
                  class: "igpd",
                  opacity: 0,
                },
                pg,
              ),
              o = {
                t: 0,
              };
            deck.loop(o, {
              t: 1,
              duration: 1.9,
              ease: "power1.in",
              repeat: -1,
              delay: i * 0.24,
              repeatDelay: 0.5,
              onUpdate: () => {
                const q = p.getPointAtLength(o.t * p._L);
                d.setAttribute("cx", q.x);
                d.setAttribute("cy", q.y);
                d.setAttribute("opacity", o.t < 0.08 ? o.t / 0.08 : o.t > 0.9 ? (1 - o.t) / 0.1 : 1);
              },
            });
          });
          rg.forEach((r, i) =>
            deck.loop(r, {
              scale: 1.9,
              opacity: 0,
              duration: 2.4,
              ease: "power1.out",
              repeat: -1,
              delay: i * 1.2,
              startAt: {
                scale: 1,
                opacity: 0.7,
              },
            }),
          );
          deck.loop("#igOrb", {
            strokeDashoffset: -1,
            duration: 60,
            ease: "none",
            repeat: -1,
          });
          deck.loop("#igGlow", {
            opacity: 0.7,
            duration: 2.6,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
        }, 3);
    },
  };
});
