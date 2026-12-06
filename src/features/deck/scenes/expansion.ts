// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «expansion» — التوسّع في المنصة… تكامل مع الأنظمة المرتبطة بالهيئة
 * Reads from the project JSON: expansion, expansionCaption
 * Uses the shared helpers gisIn/gisTx (engine/core/gis) for the junction node's glyph.
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, I, gisIn, gisTx, still } = deck;
  const { expansion, expansionCaption = "" } = deck.data;
  const EXY = [78, 204, 336, 462];
  const EXD = (i) => {
    const r = i < 4,
      y = EXY[i % 4];
    return {
      r,
      y,
      sx: r ? 1200 : 154,
      d: `M677 270C${r ? 850 : 504} 270 ${r ? 870 : 484} ${y} ${r ? 1054 : 300} ${y}`,
    };
  };
  return {
    html: `<svg id="exs" viewBox="0 0 1354 530" style="width:100%;height:100%;display:block;overflow:visible">
 <defs><radialGradient id="exGlow"><stop offset="0" stop-color="#e3c64a" stop-opacity=".28"/><stop offset="1" stop-color="#e3c64a" stop-opacity="0"/></radialGradient></defs>
 <circle cx="677" cy="270" r="230" fill="url(#exGlow)" id="exHalo"/>
 ${expansion
   .map((e, i) => {
     const p = EXD(i);
     return `<g class="exr" data-i="${i}"><path class="explan" d="${p.d}" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="4 9" stroke-linecap="round"/>
  <path class="exedge" d="${p.d}" fill="none" stroke="#B99C16" stroke-width="34"/><path class="exas" d="${p.d}" fill="none" stroke="#1d2623" stroke-width="28"/><path class="exln" d="${p.d}" fill="none" stroke="#f3f1e8" stroke-opacity=".6" stroke-width="2.5" stroke-dasharray="16 14"/>
  <circle class="excar" r="6" fill="#f0d968"/><g class="expav"><rect x="-13" y="-10" width="26" height="20" rx="5" fill="#e3c64a" stroke="#1a1a12" stroke-width="2"/><path d="M-5-4h10M-5 4h10" stroke="#1a1a12" stroke-width="2" stroke-linecap="round"/></g></g>`;
   })
   .join("")}
 <!-- the junction -->
 <g id="exHub"><circle cx="677" cy="270" r="96" fill="#1d2623" stroke="#B99C16" stroke-width="4"/><circle id="exRing" cx="677" cy="270" r="80" fill="none" stroke="#f3f1e8" stroke-opacity=".55" stroke-width="2.5" stroke-dasharray="14 12"/><circle cx="677" cy="270" r="62" fill="#4D7F71" stroke="#e3c64a" stroke-width="3.5"/>${gisIn(677, 270, 60, "contour")}${gisTx(677, 270, 60)}</g>
 <g class="excap"><rect x="487" y="478" width="380" height="44" rx="22" fill="var(--cb)" stroke="var(--gold-hi)" stroke-width="1.6"/><text x="677" y="507" text-anchor="middle" font-size="20" font-weight="800" fill="var(--ink)">${expansionCaption}</text></g>
 <!-- destinations: one road sign per system -->
 ${expansion
   .map((e, i) => {
     const p = EXD(i),
       x = p.sx,
       two = !!e[1],
       ix = p.r ? x + 112 : x - 112;
     return `<g class="exsg" data-i="${i}"><rect class="expl" x="${x - 146}" y="${p.y - 36}" width="292" height="72" rx="16"/><rect x="${x - 140}" y="${p.y - 30}" width="280" height="60" rx="11" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.4"/>
  <circle class="exib" cx="${ix}" cy="${p.y}" r="21"/><g class="exic" transform="translate(${ix - 13} ${p.y - 13}) scale(1.08)" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${I[e[2]]}</g>
  <text class="extt" x="${p.r ? x - 24 : x + 24}" y="${two ? p.y - 3 : p.y + 7}" text-anchor="middle" font-size="18.5" font-weight="900">${e[0]}</text>${two ? `<text class="exsb" x="${p.r ? x - 24 : x + 24}" y="${p.y + 20}" text-anchor="middle" font-size="13" font-weight="600">${e[1]}</text>` : ""}</g>`;
   })
   .join("")}
</svg>`,
    on: (tl, sc) => {
      const roads = $$(".exr", sc),
        signs = $$(".exsg", sc),
        seq = [0, 4, 1, 5, 2, 6, 3, 7];
      const R = roads.map((g) => {
        const as = $(".exas", g),
          L = as.getTotalLength();
        return {
          g,
          as,
          L,
          lay: [as, $(".exedge", g), $(".exln", g)],
          pav: $(".expav", g),
          car: $(".excar", g),
        };
      });
      const at = (r, t) => r.as.getPointAtLength(r.L * t);
      if (still) {
        signs.forEach((s) => s.classList.add("on"));
        R.forEach((r) => {
          gsap.set([r.pav, r.car], {
            opacity: 0,
          });
        });
        return;
      }
      R.forEach((r) => {
        gsap.set(r.lay, {
          strokeDasharray: r.L + 2,
          strokeDashoffset: r.L + 2,
        });
        gsap.set([r.pav, r.car], {
          opacity: 0,
        });
      });
      signs.forEach((s) => s.classList.remove("on"));
      tl.from(
        "#exHalo",
        {
          opacity: 0,
          scale: 0.4,
          transformOrigin: "50% 50%",
          duration: 0.9,
          ease: "power2.out",
        },
        0.2,
      )
        .from(
          "#exHub",
          {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.7,
            ease: "back.out(1.7)",
          },
          0.3,
        )
        .from(
          $$(".explan", sc),
          {
            opacity: 0,
            duration: 0.5,
            stagger: 0.05,
          },
          0.7,
        )
        .from(
          signs,
          {
            opacity: 0,
            scale: 0.8,
            transformOrigin: "50% 50%",
            duration: 0.45,
            stagger: 0.06,
            ease: "back.out(1.6)",
          },
          0.8,
        );
      /* each road is paved outward from the junction; its sign lights up when the paver arrives */
      seq.forEach((k, n) => {
        const r = R[k],
          st = {
            t: 0,
          },
          t0 = 1.7 + n * 0.5;
        tl.set(
          r.pav,
          {
            opacity: 1,
          },
          t0,
        )
          .to(
            st,
            {
              t: 1,
              duration: 1.15,
              ease: "power2.inOut",
              onUpdate: () => {
                r.lay.forEach((p) => (p.style.strokeDashoffset = (r.L + 2) * (1 - st.t)));
                const p = at(r, st.t);
                gsap.set(r.pav, {
                  x: p.x,
                  y: p.y,
                });
              },
            },
            t0,
          )
          .to(
            r.pav,
            {
              opacity: 0,
              scale: 0.3,
              transformOrigin: "50% 50%",
              duration: 0.25,
            },
            t0 + 1.15,
          )
          .add(() => {
            signs[k].classList.add("on");
            gsap.fromTo(
              signs[k],
              {
                scale: 1.14,
                transformOrigin: "50% 50%",
              },
              {
                scale: 1,
                duration: 0.7,
                ease: "elastic.out(1,.42)",
              },
            );
          }, t0 + 1.1)
          .add(() => {
            gsap.set($(".exln", r.g), {
              strokeDasharray: "16 14",
              strokeDashoffset: 0,
            });
            const c = {
              t: 0,
            };
            gsap.set(r.car, {
              opacity: 1,
            });
            const tw = gsap.to(c, {
              t: 1,
              duration: 2.6 + (k % 3) * 0.5,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              onUpdate: () => {
                const p = at(r, 0.16 + c.t * 0.84);
                gsap.set(r.car, {
                  x: p.x,
                  y: p.y,
                });
              },
            });
            deck.loops.push(tw);
          }, t0 + 1.3);
      });
      tl.add(() => {
        deck.loop("#exRing", {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 16,
          ease: "none",
          repeat: -1,
        });
        deck.loop("#exHalo", {
          opacity: 0.55,
          duration: 1.8,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }, 1);
    },
  };
});
