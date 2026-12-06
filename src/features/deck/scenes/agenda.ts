// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «agenda» — ثماني محطات لهدف واحد
 * Reads from the project JSON: agenda · chapters (names a dot whose slide is bare, so carries no eyebrow)
 * Publishes on the deck context (read by engine/runtime/navigation.ts for the between-chapters zoom):
 *   deck.AGW — the stations road's width in design units · deck.AGP — the stations' centres · deck.AGD — the road path
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, el, still } = deck;
  const { agenda } = deck.data;
  /* v126 · the stations road is as wide as the slide (1354 on a 16:9 screen, more on a wider one) */
  const AGW = deck.stageW - 246,
    AGS = (AGW - 248) / 7;
  const AGP = agenda.map((_, i) => [AGW - 92 - i * AGS, i % 2 ? 326 : 234]);
  const AGD =
    `M${AGW} 280C${AGW - 34} 280 ${AGW - 38} 234 ${AGW - 92} 234` +
    AGP.slice(1)
      .map((q) => `S${q[0] + AGS / 2} ${q[1]} ${q[0]} ${q[1]}`)
      .join("") +
    "S30 280 0 280";
  deck.AGW = AGW;
  deck.AGP = AGP;
  deck.AGD = AGD;
  return {
    html: `<svg id="agd" viewBox="0 0 ${AGW} 552" style="width:100%;height:100%;overflow:visible">
 <path class="agr" d="${AGD}" fill="none" stroke="#B99C16" stroke-width="54" stroke-linecap="butt"/><path class="agr" id="agP" d="${AGD}" fill="none" stroke="#1b2522" stroke-width="47"/><path id="agL" d="${AGD}" fill="none" stroke="#f3f1e8" stroke-opacity=".65" stroke-width="3" stroke-dasharray="22 18"/>
 ${agenda
   .map((x, i) => {
     const [px, py] = AGP[i],
       up = !(i % 2),
       ty = up ? py - 152 : py + 86;
     return `<g class="agst" data-c="${i}" tabindex="0" role="button" aria-label="${x[1]}"><rect x="${px - 80}" y="${up ? py - 190 : py - 44}" width="160" height="234" rx="16" fill="transparent"/><path d="M${px} ${up ? py - 58 : py + 40}V${up ? py - 40 : py + 58}" stroke="var(--gold-hi)" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/>
  <circle class="agc" cx="${px}" cy="${py}" r="37" fill="var(--bgs)" stroke="var(--gold-hi)" stroke-width="4"/>${AIC(x[0], px, py, "var(--gold-hi)", 1.35, 1.8)}
  <text x="${px}" y="${ty}" text-anchor="middle" font-size="30" font-weight="900" fill="var(--gold-hi)" style="direction:ltr">0${i + 1}</text><text x="${px}" y="${ty + 36}" text-anchor="middle" font-size="25" font-weight="900" fill="var(--ink)">${x[1]}</text>
  <text x="${px}" y="${ty + 63}" text-anchor="middle" font-size="16" font-weight="600" fill="var(--mute)">${x[2][0]}</text><text x="${px}" y="${ty + 85}" text-anchor="middle" font-size="16" font-weight="600" fill="var(--mute)">${x[2][1]}</text></g>`;
   })
   .join("")}
 <g id="agCar"><circle r="19" fill="none" stroke="#e3c64a" stroke-opacity=".4" stroke-width="2"/><path d="M-13 0L9 -10L3 0L9 10Z" fill="#e3c64a"/></g></svg>`,
    on: (tl, sc) => {
      const g = $("#agd", sc),
        st = $$(".agst", sc),
        P = $("#agP"),
        L = P.getTotalLength();
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        const jump = (e) => {
          const b = e.target.closest(".agst");
          if (b) deck.go(deck.first[+b.dataset.c]);
        };
        g.addEventListener("click", jump);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter") jump(e);
        });
      }
      if (!g.dataset.d) {
        g.dataset.d = 1;
        const dg = el("g", {
          id: "agDots",
        });
        /* v169 · the dots sit above the stations' wide click areas, so a press on a dot always opens that dot's slide */
        g.insertBefore(dg, $("#agCar", g));
        const tx = (x) => {
            let lo = 0,
              hi = L;
            for (let k = 0; k < 24; k++) {
              const m = (lo + hi) / 2;
              P.getPointAtLength(m).x > x ? (lo = m) : (hi = m);
            }
            return lo;
          },
          T = AGP.map((q) => tx(q[0]));
        T.push(tx(22));
        agenda.forEach((_, c) => {
          const n = deck.S.filter((x) => x.ch === c).length - 1,
            a = T[c] + 44,
            b = T[c + 1] - (c < agenda.length - 1 ? 44 : 0);
          for (let k = 0; k < n; k++) {
            const q = P.getPointAtLength(a + ((b - a) * (k + 1)) / (n + 1));
            el(
              "circle",
              {
                class: "agdot",
                cx: q.x,
                cy: q.y,
                r: 6.5,
                "data-i": deck.first[c] + k + 1,
              },
              dg,
            );
          }
        });
        dg.addEventListener(
          "click",
          (e) => {
            const d = e.target.closest(".agdot");
            if (!d) return;
            if (+d.dataset.i === deck.cur) {
              still ||
                gsap.fromTo(
                  d,
                  {
                    scale: 1.8,
                  },
                  {
                    scale: 1,
                    transformOrigin: "50% 50%",
                    duration: 0.6,
                    ease: "elastic.out(1,.4)",
                  },
                );
              return;
            }
            deck.go(+d.dataset.i);
          },
          false,
        );
        /* v169 · the small dots are the slides inside each station: pointing at one names it, and the dot of this very slide is marked */
        const tip = el(
            "g",
            {
              id: "agTip",
              opacity: 0,
              "pointer-events": "none",
            },
            g,
          ),
          tr = el(
            "rect",
            {
              rx: 14,
              height: 30,
              class: "agtr",
            },
            tip,
          ),
          tt = el(
            "text",
            {
              "text-anchor": "middle",
              "font-size": 15.5,
              "font-weight": 800,
              class: "agtt",
            },
            tip,
          );
        const self = deck.S.findIndex((x) => x.scene === "agenda");
        $$(".agdot", dg).forEach((d) => {
          if (+d.dataset.i === self) d.classList.add("now");
        });
        dg.addEventListener(
          "mouseover",
          (e) => {
            const d = e.target.closest(".agdot");
            if (!d) return;
            const i = +d.dataset.i,
              x = +d.getAttribute("cx"),
              y = +d.getAttribute("cy");
            /* a bare slide (the opening and the closing) carries no eyebrow: it is named by its chapter, as the rail and the header already do */
            tt.textContent =
              String(i + 1).padStart(2, "0") + " · " + (deck.S[i].eyebrow || deck.data.chapters[deck.S[i].ch]);
            const w = Math.max(90, tt.getComputedTextLength() + 30);
            tr.setAttribute("width", w);
            tr.setAttribute("x", x - w / 2);
            tr.setAttribute("y", y - 50);
            tt.setAttribute("x", x);
            tt.setAttribute("y", y - 29.5);
            gsap.killTweensOf(tip);
            gsap.fromTo(
              tip,
              {
                opacity: 0,
                y: 8,
              },
              {
                opacity: 1,
                y: 0,
                duration: still ? 0 : 0.25,
                ease: "power2.out",
              },
            );
          },
          false,
        );
        dg.addEventListener(
          "mouseout",
          (e) => {
            if (e.target.closest(".agdot"))
              gsap.to(tip, {
                opacity: 0,
                duration: 0.18,
              });
          },
          false,
        );
      }
      $$(".agr", sc).forEach((r) =>
        gsap.set(r, {
          strokeDasharray: L + 2,
          strokeDashoffset: L + 2,
        }),
      );
      gsap.set("#agL", {
        opacity: 0,
      });
      gsap.set(st, {
        opacity: 1,
      });
      gsap.set("#agCar", {
        opacity: 1,
      });
      const car = $("#agCar"),
        o = {
          t: 0,
        },
        put = () => {
          const q = P.getPointAtLength(o.t * L),
            q2 = P.getPointAtLength(Math.min(L, o.t * L + 2));
          car.setAttribute("transform", `translate(${q.x} ${q.y}) rotate(${(Math.atan2(q2.y - q.y, q2.x - q.x) * 180) / Math.PI + 180})`);
        };
      put();
      tl.to(
        $$(".agr", sc),
        {
          strokeDashoffset: 0,
          duration: 2.4,
          ease: "power1.inOut",
        },
        0.3,
      )
        .to(
          o,
          {
            t: 0.985,
            duration: 2.4,
            ease: "power1.inOut",
            onUpdate: put,
          },
          0.3,
        )
        .to(
          "#agL",
          {
            opacity: 1,
            duration: 0.4,
          },
          2.5,
        )
        .to(
          "#agCar",
          {
            opacity: 0,
            duration: 0.3,
          },
          2.6,
        );
      tl.from(
        $$(".agdot", sc),
        {
          opacity: 0,
          scale: 0,
          transformOrigin: "50% 50%",
          duration: 0.3,
          stagger: 0.06,
          ease: "back.out(2.5)",
        },
        0.9,
      );
      st.forEach((x, i) => {
        const at = 0.3 + 2.4 * (0.08 + 0.11 * i);
        tl.from(
          x,
          {
            opacity: 0,
            y: i % 2 ? 26 : -26,
            duration: 0.5,
            ease: "back.out(1.8)",
          },
          at,
        );
      });
      tl.add(
        () =>
          deck.loop("#agL", {
            strokeDashoffset: 80,
            duration: 1.6,
            ease: "none",
            repeat: -1,
          }),
        2.9,
      );
    },
  };
});
