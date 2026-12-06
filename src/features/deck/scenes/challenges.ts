// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «challenges» — تحدّيات واجهتنا على الطريق
 * Reads from the project JSON: challenges — [title, desc, [[iconKey, pointText], …], extraLabel?]
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, CH_I, I, ic, still } = deck;
  const { challenges } = deck.data;
  /* one barrier per challenge, spread between the start and the finish flag */
  const CHX = (i) => 1172 - i * (930 / (challenges.length - 1));
  return {
    html: `<div class="chw">
 <svg id="chv" viewBox="0 0 1354 300" style="width:100%;height:300px;display:block;overflow:visible">
  <defs><linearGradient id="chA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3532"/><stop offset="1" stop-color="#141b19"/></linearGradient><pattern id="chStr" width="24" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><rect width="24" height="12" fill="#f3f1e8"/><rect width="12" height="12" fill="#c0392b"/></pattern></defs>
  <rect x="0" y="196" width="1354" height="84" fill="url(#chA)"/><path d="M0 197H1354" stroke="#B99C16" stroke-width="2.5"/><path id="chLn" d="M0 238H1354" stroke="#f3f1e8" stroke-opacity=".5" stroke-width="3" stroke-dasharray="40 30"/><path d="M0 279H1354" stroke="#f3f1e8" stroke-opacity="0.5" stroke-width="2"/>
  <g id="chDest"><path d="M70 262V120" stroke="#8a9391" stroke-width="5" stroke-linecap="round"/><path id="chFlag" d="M72 122h58l-14 20 14 20H72z" fill="#4D7F71" stroke="#e3c64a" stroke-width="2"/><path d="M84 142l8 8 14-16" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" id="chFk"/><text id="gateT" x="96" y="100" text-anchor="middle" font-size="26" font-weight="900" fill="var(--gold-hi)" style="direction:ltr">0 / 6</text></g>
  ${challenges
    .map((c, i) => {
      const x = CHX(i),
        w = c[0].split(" "),
        h = Math.ceil(w.length / 2),
        l1 = w.length > 2 ? w.slice(0, h).join(" ") : c[0],
        l2 = w.length > 2 ? w.slice(h).join(" ") : "";
      return `<g class="chg" data-i="${i}" tabindex="0" role="button" aria-label="${c[0]}"><rect x="${x - 92}" y="0" width="184" height="290" fill="transparent"/>
   <rect class="chsel" x="${x - 90}" y="2" width="180" height="186" rx="16" fill="rgba(227,198,74,.08)" stroke="var(--gold-hi)" stroke-width="2" opacity="0"/>
   <text x="${x}" y="${l2 ? 28 : 40}" text-anchor="middle" font-size="18" font-weight="900" fill="var(--ink)">${l1}</text>${l2 ? `<text x="${x}" y="52" text-anchor="middle" font-size="18" font-weight="900" fill="var(--ink)">${l2}</text>` : ""}
   <g class="chwarn" transform="translate(${x - 37} 66) scale(1.12)"><path d="M33 4L62 55H4z" fill="#f3f1e8" stroke="#c0392b" stroke-width="6" stroke-linejoin="round"/><g transform="translate(21.6 26.3) scale(.95)" fill="none" stroke="#1b2522" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${I[CH_I[i]]}</g></g>
   <g class="chok"><circle cx="${x}" cy="102" r="33" fill="#4D7F71" stroke="#e3c64a" stroke-width="3.5"/><path d="M${x - 14} 102l10 10 18-20" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>
   <path d="M${x} 196V140" stroke="#8a9391" stroke-width="4"/><rect x="${x - 11}" y="172" width="22" height="30" rx="4" fill="#3a4542" stroke="#8a9391" stroke-width="1.5"/><circle class="chled" cx="${x}" cy="182" r="4" fill="#e0564a"/>
   <g class="charm"><rect x="${x - 6}" y="198" width="12" height="88" rx="3" fill="url(#chStr)" stroke="#7a1f16" stroke-width="1"/></g></g>`;
    })
    .join("")}
  <g id="chCar"><ellipse cx="57" cy="1" rx="62" ry="4.5" fill="#000" opacity=".4"/><g transform="scale(.95)"><path d="M0 -12L3 -24Q5 -29 13 -30L34 -33L48 -47Q52 -51 60 -51H90Q98 -51 102 -46L112 -32Q120 -30 120 -23V-12Z" fill="#e3c64a" stroke="#8a7308" stroke-width="1.5"/><path d="M40 -35L51 -47H70V-35ZM74 -47H90Q95 -47 98 -43L104 -35H74Z" fill="#35594f"/><rect x="1" y="-25" width="6" height="5" rx="1.5" fill="#fff8c9"/><rect x="0" y="-15" width="120" height="4" fill="#4c5553"/>${[26, 96].map((x) => `<g transform="translate(${x} -11)"><circle r="11" fill="#0c1211"/><g class="whl"><circle r="6" fill="#c9d0cd"/><path d="M0 -5V5M-5 0H5" stroke="#59625f" stroke-width="1.3"/></g></g>`).join("")}</g></g></svg>
 <div class="chp"><div class="chq"><small><span id="chN"></span></small><h3 id="chT"></h3><p id="chD"></p></div><button class="chsol" id="chS"><span class="chlock">${ic("barrier", "currentColor", 1.6)}</span><div class="chans"><small>${ic("checkC", "currentColor", 2.2)}كيف تجاوزناه<b class="chlead" id="chLead"></b></small><div id="chAns"></div></div></button></div></div>`,
    on: (tl, sc) => {
      const gs = $$(".chg", sc),
        done = new Set();
      let cur = 0;
      const d = () => (still ? 0 : 1);
      const carTo = () => {
        let k = 0;
        while (done.has(k)) k++;
        const x = k >= challenges.length ? 120 : CHX(k) + 22,
          c = $("#chCar"),
          from = gsap.getProperty(c, "x");
        if (Math.abs(from - x) < 2) return;
        gsap.to(c, {
          x,
          duration: d() * Math.min(2.2, 0.5 + Math.abs(from - x) / 320),
          ease: "power2.inOut",
        });
        if (!still) {
          const w = gsap.to($$("#chCar .whl"), {
            rotation: -360 * 3,
            transformOrigin: "50% 50%",
            duration: 1.4,
            ease: "power2.inOut",
          });
        }
      };
      const show = (i) => {
        cur = i;
        gs.forEach((g, k) =>
          gsap.to($(".chsel", g), {
            opacity: k == i ? 1 : 0,
            duration: 0.2 * d(),
          }),
        );
        const c = challenges[i];
        $("#chN").textContent = "التحدي " + (i + 1) + " من " + challenges.length;
        $("#chT").textContent = c[0];
        $("#chD").textContent = c[1];
        $("#chLead").textContent = c[3] ? "· " + c[3] : "";
        $("#chAns").innerHTML = c[2]
          .map((p) => `<span class="chpt"><i>${ic(p[0], "currentColor", 1.8)}</i><span>${p[1]}</span></span>`)
          .join("");
        $("#chS").classList.toggle("open", done.has(i));
        if (!still)
          gsap.fromTo(
            ".chq>*",
            {
              x: 20,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.3,
              stagger: 0.05,
            },
          );
      };
      const solve = (i) => {
        if (done.has(i)) return;
        done.add(i);
        const g = gs[i],
          x = CHX(i);
        gsap.to($(".charm", g), {
          rotation: 116,
          svgOrigin: x + " 198",
          duration: 0.8 * d(),
          ease: "back.out(1.6)",
        });
        gsap.to($(".chwarn", g), {
          opacity: 0,
          duration: 0.25 * d(),
        });
        gsap.fromTo(
          $(".chok", g),
          {
            opacity: 0,
            scale: 0.3,
            transformOrigin: "50% 50%",
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5 * d(),
            ease: "back.out(2.5)",
          },
        );
        $(".chled", g).setAttribute("fill", "#5fd08f");
        const n = done.size;
        $("#gateT").textContent = n + " / " + challenges.length;
        $("#chS").classList.add("open");
        if (!still) {
          gsap.fromTo(
            ".chans small",
            {
              y: 10,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              delay: 0.12,
            },
          );
          gsap.fromTo(
            ".chpt",
            {
              x: 22,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.4,
              delay: 0.22,
              stagger: 0.1,
              ease: "power2.out",
            },
          );
        }
        gsap.delayedCall(0.35 * d(), carTo);
        if (n == challenges.length) {
          gsap.to("#chFlag,#chFk", {
            opacity: 1,
            duration: 0.4 * d(),
            delay: 1.2 * d(),
          });
          if (!still)
            gsap.fromTo(
              "#chFlag",
              {
                scaleX: 0,
                svgOrigin: "72 142",
              },
              {
                scaleX: 1,
                duration: 0.6,
                delay: 1.2,
                ease: "back.out(2)",
              },
            );
        }
      };
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        const hit = (e) => {
          const g = e.target.closest(".chg");
          if (!g) return;
          const i = +g.dataset.i;
          show(i);
          solve(i);
        };
        $("#chv").addEventListener("click", hit);
        $("#chv").addEventListener("keydown", (e) => {
          if (e.key === "Enter") hit(e);
        });
        $("#chS").addEventListener("click", () => solve(cur));
      }
      done.clear();
      gs.forEach((g, i) => {
        gsap.set($(".charm", g), {
          rotation: 14,
          svgOrigin: CHX(i) + " 198",
        });
        gsap.set($(".chwarn", g), {
          opacity: 1,
        });
        gsap.set($(".chok", g), {
          opacity: 0,
        });
        $(".chled", g).setAttribute("fill", "#e0564a");
      });
      gsap.set("#chCar", {
        x: CHX(0) + 22,
        y: 262,
      });
      gsap.set("#chFlag,#chFk", {
        opacity: 0.0,
      });
      $("#gateT").textContent = "0 / " + challenges.length;
      show(0);
      tl.from(
        gs,
        {
          opacity: 0,
          y: -20,
          duration: 0.45,
          stagger: 0.1,
          ease: "back.out(1.8)",
        },
        0.4,
      )
        .from(
          "#chCar",
          {
            x: 1500,
            duration: 1,
            ease: "power2.out",
          },
          0.5,
        )
        .from(
          ".chp",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
          },
          1,
        );
      deck.loop($$(".chled", sc), {
        opacity: 0.35,
        duration: 0.6,
        yoyo: true,
        repeat: -1,
        stagger: 0.1,
      });
    },
  };
});
