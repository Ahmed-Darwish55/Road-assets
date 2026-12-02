// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «scattered-apps» — تطبيقات مختلفة لقرار واحد
 * Reads from the project JSON: —
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, ic, still } = deck;
  /* 4 windows */
  const CSC = [
    [118, 92, -7, "cam", "الكاميرات", "#4E738A"],
    [352, 66, 4, "bars", "العدادات", "#A39383"],
    [596, 78, -4, "warn", "الحوادث", "#A8483D"],
    [790, 176, 7, "truck", "الشحن", "#76777A"],
    [104, 292, 6, "road", "الأصول", "#B99C16"],
    [776, 372, -6, "tool", "الصيانة", "#35594f"],
  ];
  return {
    html: `<div class="split" style="grid-template-columns:400px 1fr">
 <div><p class="lead" data-in>كل معلومة في شاشة، وكل شاشة في تطبيق. والصورة الكاملة لا تكتمل إلا في رأس من يجمعها يدويًا.</p>
 <button class="btn pop" id="merge" style="margin-top:24px">${ic("cop")}<span>وحِّدها في منصة واحدة</span></button>
 <p class="lead" id="mergeSay" style="margin-top:18px;font-size:20px;opacity:0;color:var(--gold-hi)">متخذ القرار لا يحتاج أن يفتح أنظمة عديدة ليرى الصورة.</p></div>
 <svg id="cmp" viewBox="0 0 900 540" style="width:100%;height:100%;overflow:visible" aria-hidden="true">
 <defs><linearGradient id="cBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d9685"/><stop offset="1" stop-color="#27443c"/></linearGradient><linearGradient id="cHead" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fb5a5"/><stop offset="1" stop-color="#35594f"/></linearGradient><linearGradient id="cBm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e3c64a" stop-opacity=".0"/><stop offset="1" stop-color="#e3c64a" stop-opacity=".28"/></linearGradient></defs>
 ${CSC.map((c) => `<path class="cg" d="M450 372L${c[0]} ${c[1]}" stroke="var(--gold-hi)" stroke-width="1.8" stroke-dasharray="3 7" stroke-linecap="round"/>`).join("")}
 <path id="cbeam" d="M420 372L250 292H650L480 372Z" fill="url(#cBm)"/>
 <g id="cbig"><path d="M428 292h44l10 22h-64z" fill="#5d6466"/><rect x="392" y="313" width="116" height="7" rx="3" fill="#76777A"/><rect x="236" y="36" width="428" height="258" rx="14" fill="#0b1210" stroke="#e3c64a" stroke-width="3"/><rect x="247" y="47" width="406" height="236" rx="7" fill="#14231f"/><rect x="247" y="47" width="406" height="30" rx="7" fill="#4D7F71"/><text x="450" y="68" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">المنصة الموحّدة</text>
  ${CSC.map((c, i) => {
    const x = 262 + (2 - (i % 3)) * 128,
      y = 90 + Math.floor(i / 3) * 94;
    return `<g class="ct"><rect x="${x}" y="${y}" width="120" height="84" rx="10" fill="rgba(255,255,255,.07)" stroke="rgba(227,198,74,.35)" stroke-width="1"/>${AIC(c[3], x + 60, y + 32, "#e3c64a", 1.25, 1.8)}<text x="${x + 60}" y="${y + 70}" text-anchor="middle" font-size="14.5" font-weight="700" fill="#f3f1e8">${c[4]}</text></g>`;
  }).join("")}</g>
 ${CSC.map((c) => `<g class="cs"><rect x="-76" y="-54" width="152" height="96" rx="9" fill="#0b1210" stroke="#8a9391" stroke-width="1.6"/><rect x="-69" y="-47" width="138" height="82" rx="4" fill="#16221f"/><rect x="-69" y="-47" width="138" height="17" rx="4" fill="${c[5]}"/><circle cx="58" cy="-38.500" r="3" fill="#fff" opacity=".7"/>${AIC(c[3], -36, -2, "#e3c64a", 1.2, 1.8)}<rect x="-6" y="-14" width="62" height="6" rx="3" fill="rgba(255,255,255,.35)"/><rect x="-6" y="-1" width="44" height="6" rx="3" fill="rgba(255,255,255,.2)"/><rect x="-6" y="12" width="54" height="6" rx="3" fill="rgba(255,255,255,.2)"/><path d="M-10 42h20l4 10h-28z" fill="#5d6466"/><text x="0" y="74" text-anchor="middle" font-size="16" font-weight="700" fill="var(--mute)">${c[4]}</text></g>`).join("")}
 ${[
   [384, 318, 30],
   [512, 300, 38],
   [452, 270, 26],
 ]
   .map(
     (q) =>
       `<text class="cq" x="${q[0]}" y="${q[1]}" text-anchor="middle" font-size="${q[2]}" font-weight="900" fill="var(--gold-hi)">؟</text>`,
   )
   .join("")}
 <g id="cman"><ellipse cx="0" cy="2" rx="62" ry="7" fill="#000" opacity=".35"/><path d="M-56 0C-56 -34 -30 -46 0 -46C30 -46 56 -34 56 0Z" fill="url(#cBody)" stroke="#e3c64a" stroke-opacity=".55" stroke-width="1.2"/><path d="M-9 -46L0 -34L9 -46" fill="none" stroke="#e3c64a" stroke-opacity=".7" stroke-width="1.6" stroke-linejoin="round"/><g id="chead"><rect x="-8" y="-58" width="16" height="16" rx="6" fill="#35594f"/><circle cx="0" cy="-76" r="24" fill="url(#cHead)" stroke="#e3c64a" stroke-opacity=".6" stroke-width="1.2"/></g></g>
 <g id="cok"><circle cx="556" cy="352" r="22" fill="#4D7F71" stroke="#e3c64a" stroke-width="3"/><path d="M545 352l8 8 14-16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg></div>`,
    on: (tl, sc) => {
      const cs = $$(".cs", sc),
        cg = $$(".cg", sc),
        cq = $$(".cq", sc);
      let live = [];
      const stop = () => {
        live.forEach((x) => x.kill());
        live = [];
      };
      const reset = () => {
        stop();
        cs.forEach((c, i) =>
          gsap.set(c, {
            x: CSC[i][0],
            y: CSC[i][1],
            rotation: CSC[i][2],
            scale: 1,
            opacity: 1,
            svgOrigin: "0 0",
          }),
        );
        gsap.set(cg, {
          opacity: 0,
        });
        gsap.set(cq, {
          opacity: 1,
          y: 0,
        });
        gsap.set("#cbig", {
          opacity: 0,
          scale: 0.6,
          svgOrigin: "450 165",
        });
        gsap.set($$(".ct", sc), {
          opacity: 1,
          scale: 1,
        });
        gsap.set("#cbeam,#cok", {
          opacity: 0,
        });
        gsap.set("#cok", {
          scale: 0.3,
          svgOrigin: "556 352",
        });
        gsap.set("#cman", {
          x: 450,
          y: 536,
          scale: 1.9,
          svgOrigin: "0 0",
        });
        gsap.set("#chead", {
          rotation: 0,
          svgOrigin: "0 -52",
        });
        gsap.set("#mergeSay", {
          opacity: 0,
        });
      };
      const lost = () => {
        if (still) return;
        const a = gsap.to("#chead", {
          keyframes: {
            rotation: [-13, 12, -8, 14, 0],
          },
          duration: 3.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        const g2 = gsap.timeline({
          repeat: -1,
        });
        [0, 3, 1, 4, 2, 5].forEach((k, i) =>
          g2.to(
            cg[k],
            {
              opacity: 0.9,
              duration: 0.14,
              yoyo: true,
              repeat: 1,
            },
            i * 0.42,
          ),
        );
        const q = gsap.to(cq, {
          y: -10,
          duration: 1.1,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.25,
        });
        const f = gsap.to(cs, {
          y: "+=7",
          duration: 2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.22,
        });
        live = [a, g2, q, f];
        deck.loops.push(a, g2, q, f);
      };
      reset();
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $("#merge").addEventListener("click", () => {
          if (sc.dataset.m === "1") {
            sc.dataset.m = "0";
            reset();
            lost();
            return;
          }
          sc.dataset.m = "1";
          stop();
          const d = still ? 0 : 1,
            m = gsap.timeline();
          m.to(
            cg,
            {
              opacity: 0,
              duration: 0.2 * d,
            },
            0,
          )
            .to(
              cq,
              {
                opacity: 0,
                y: -24,
                duration: 0.3 * d,
              },
              0,
            )
            .to(
              "#chead",
              {
                rotation: 0,
                duration: 0.4 * d,
                ease: "back.out(2)",
              },
              0,
            )
            .to(
              cs,
              {
                x: 450,
                y: 165,
                scale: 0.18,
                rotation: 0,
                opacity: 0,
                duration: 0.7 * d,
                stagger: 0.09 * d,
                ease: "back.in(1.4)",
              },
              0.1 * d,
            )
            .to(
              "#cbig",
              {
                opacity: 1,
                scale: 1,
                duration: 0.7 * d,
                ease: "back.out(1.6)",
              },
              0.75 * d,
            )
            .from(
              $$(".ct", sc),
              {
                scale: 0,
                opacity: 0,
                transformOrigin: "50% 50%",
                duration: 0.4 * d,
                stagger: 0.07 * d,
                ease: "back.out(2)",
              },
              1.05 * d,
            )
            .to(
              "#cbeam",
              {
                opacity: 1,
                duration: 0.5 * d,
              },
              1.3 * d,
            )
            .to(
              "#cok",
              {
                opacity: 1,
                scale: 1,
                duration: 0.45 * d,
                ease: "back.out(3)",
              },
              1.5 * d,
            )
            .to(
              "#mergeSay",
              {
                opacity: 1,
                duration: 0.5 * d,
              },
              1.5 * d,
            );
        });
      }
      sc.dataset.m = "0";
      tl.from(
        cs,
        {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          stagger: 0.14,
          ease: "back.out(2)",
        },
        0.5,
      )
        .from(
          "#cman",
          {
            y: "+=40",
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          0.4,
        )
        .from(
          cq,
          {
            opacity: 0,
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.3,
            stagger: 0.12,
            ease: "back.out(3)",
          },
          1.5,
        )
        .add(lost, 1.9);
    },
  };
});
