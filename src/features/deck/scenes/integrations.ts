// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «integrations» — نقاط التكامل… ما تمّ ربطه بالمنصة
 * Reads from the project JSON: integrations
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, IG_I, el, gisIn } = deck;
  const { integrations } = deck.data;
  /* 12 integrations · v117: an orbit (مدار) — the platform is the glowing core, the completed integrations sit on one orbit around it and feed it with light */
  return {
    html: (() => {
      const D = integrations.map((x, i) => [x[0], IG_I[i], x[1]]).filter((x) => x[2] == "done"),
        C = [677, 262],
        RX = 540,
        RY = 186,
        AN = [-150, -110, -70, -30, 30, 70, 110, 150];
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
 <g id="igHub"><circle class="igring" cx="${C[0]}" cy="${C[1]}" r="96"/><circle class="igring" cx="${C[0]}" cy="${C[1]}" r="96"/><circle cx="${C[0]}" cy="${C[1]}" r="92" fill="url(#igCore)" stroke="#e3c64a" stroke-width="4"/>${gisIn(C[0], C[1], 90)}<circle cx="${C[0]}" cy="${C[1]}" r="80" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.2"/><text x="${C[0]}" y="${C[1] - 4}" text-anchor="middle" font-size="27" font-weight="900" fill="#fff">المنصة</text><text x="${C[0]}" y="${C[1] + 30}" text-anchor="middle" font-size="27" font-weight="900" fill="#f0d968">الموحّدة</text></g>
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
