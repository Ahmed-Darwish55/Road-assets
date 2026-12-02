// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «builder» — ليست تطبيقًا فقط… بل أدوات تبني التطبيقات
 * Reads from the project JSON: builderBlocks, roads
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, MAPD, el, ic, smooth, still } = deck;
  const { builderBlocks, roads: ROADS } = deck.data;
  deck.typer = undefined;
  return {
    html: `<div class="bd">
 <div class="bdS">
  <div class="bds" data-i="0"><b>01</b><div><p>لوحة متخذ القرار تُركَّب من مكوّنات جاهزة</p><div class="bdpal">${builderBlocks.map((x, i) => `<span class="bdc" data-k="${i}">${ic(x[0])}${x[1]}</span>`).join("")}</div></div></div>
  <div class="bds" data-i="1"><b>02</b><div><p>والمعادلات المرورية تتغيّر دون برمجة</p><div class="bdfx"><i>${ic("fx")}</i><span class="tk">A</span><u>×</u><span class="tk sw"><em class="o">B</em><em class="n">C</em></span><u>÷</u><span class="tk">D</span></div></div></div>
  <div class="bds" data-i="2"><b>03</b><div><p>والمظهر يتبدّل بحسب المناسبة</p><div class="sw" id="themes">${[
    ["#4D7F71", "الافتراضي", 1, "def"],
    ["#5aba1c", "اليوم الوطني", 0, "nd"],
    ["#1b8354", "موسم الحج", 0, "hj"],
  ]
    .map(
      (t) =>
        `<button data-c="${t[0]}" data-k="${t[3]}" data-nm="${t[1]}" aria-pressed="${!!t[2]}"><i style="background:${t[0]}"></i>${t[1]}</button>`,
    )
    .join("")}</div></div></div>
 </div>
 <div class="bdC" id="canvas"><div class="bdt"><span><i></i><i></i><i></i></span><em class="bdocc"><svg class="o-nd" viewBox="0 0 24 24"><path d="M12 22V11M12 11C12 7 9 5 5 5c1 4 3 6 7 6zM12 11c0-4 3-6 7-6-1 4-3 6-7 6zM12 9C11 5 12 3 12 2c1 1 2 3 0 7zM6 13c2-2 4-2 6-1M18 13c-2-2-4-2-6-1"/></svg><svg class="o-hj" viewBox="0 0 24 24"><path d="M4 8l8-4 8 4v10l-8 4-8-4zM4 8l8 4 8-4M12 12v10M4 11.500l8 4 8-4"/></svg><u id="bdOcc"></u></em><b>لوحة تنفيذية</b><svg class="bddec d-hj" viewBox="0 0 1100 30" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 30L14 6L28 30Z"/><path class="f" d="M14 6V1"/><path class="d" d="M11 30V21a3 3 0 0 1 6 0V30"/><path d="M28 30L42 6L56 30Z"/><path class="f" d="M42 6V1"/><path class="d" d="M39 30V21a3 3 0 0 1 6 0V30"/><path d="M56 30L70 6L84 30Z"/><path class="f" d="M70 6V1"/><path class="d" d="M67 30V21a3 3 0 0 1 6 0V30"/><path d="M84 30L98 6L112 30Z"/><path class="f" d="M98 6V1"/><path class="d" d="M95 30V21a3 3 0 0 1 6 0V30"/><path d="M112 30L126 6L140 30Z"/><path class="f" d="M126 6V1"/><path class="d" d="M123 30V21a3 3 0 0 1 6 0V30"/><path d="M140 30L154 6L168 30Z"/><path class="f" d="M154 6V1"/><path class="d" d="M151 30V21a3 3 0 0 1 6 0V30"/><path d="M168 30L182 6L196 30Z"/><path class="f" d="M182 6V1"/><path class="d" d="M179 30V21a3 3 0 0 1 6 0V30"/><path d="M196 30L210 6L224 30Z"/><path class="f" d="M210 6V1"/><path class="d" d="M207 30V21a3 3 0 0 1 6 0V30"/><path d="M224 30L238 6L252 30Z"/><path class="f" d="M238 6V1"/><path class="d" d="M235 30V21a3 3 0 0 1 6 0V30"/><path d="M252 30L266 6L280 30Z"/><path class="f" d="M266 6V1"/><path class="d" d="M263 30V21a3 3 0 0 1 6 0V30"/><path d="M280 30L294 6L308 30Z"/><path class="f" d="M294 6V1"/><path class="d" d="M291 30V21a3 3 0 0 1 6 0V30"/><path d="M308 30L322 6L336 30Z"/><path class="f" d="M322 6V1"/><path class="d" d="M319 30V21a3 3 0 0 1 6 0V30"/><path d="M336 30L350 6L364 30Z"/><path class="f" d="M350 6V1"/><path class="d" d="M347 30V21a3 3 0 0 1 6 0V30"/><path d="M364 30L378 6L392 30Z"/><path class="f" d="M378 6V1"/><path class="d" d="M375 30V21a3 3 0 0 1 6 0V30"/><path d="M392 30L406 6L420 30Z"/><path class="f" d="M406 6V1"/><path class="d" d="M403 30V21a3 3 0 0 1 6 0V30"/><path d="M420 30L434 6L448 30Z"/><path class="f" d="M434 6V1"/><path class="d" d="M431 30V21a3 3 0 0 1 6 0V30"/><path d="M448 30L462 6L476 30Z"/><path class="f" d="M462 6V1"/><path class="d" d="M459 30V21a3 3 0 0 1 6 0V30"/><path d="M476 30L490 6L504 30Z"/><path class="f" d="M490 6V1"/><path class="d" d="M487 30V21a3 3 0 0 1 6 0V30"/><path d="M504 30L518 6L532 30Z"/><path class="f" d="M518 6V1"/><path class="d" d="M515 30V21a3 3 0 0 1 6 0V30"/><path d="M532 30L546 6L560 30Z"/><path class="f" d="M546 6V1"/><path class="d" d="M543 30V21a3 3 0 0 1 6 0V30"/><path d="M560 30L574 6L588 30Z"/><path class="f" d="M574 6V1"/><path class="d" d="M571 30V21a3 3 0 0 1 6 0V30"/><path d="M588 30L602 6L616 30Z"/><path class="f" d="M602 6V1"/><path class="d" d="M599 30V21a3 3 0 0 1 6 0V30"/><path d="M616 30L630 6L644 30Z"/><path class="f" d="M630 6V1"/><path class="d" d="M627 30V21a3 3 0 0 1 6 0V30"/><path d="M644 30L658 6L672 30Z"/><path class="f" d="M658 6V1"/><path class="d" d="M655 30V21a3 3 0 0 1 6 0V30"/><path d="M672 30L686 6L700 30Z"/><path class="f" d="M686 6V1"/><path class="d" d="M683 30V21a3 3 0 0 1 6 0V30"/><path d="M700 30L714 6L728 30Z"/><path class="f" d="M714 6V1"/><path class="d" d="M711 30V21a3 3 0 0 1 6 0V30"/><path d="M728 30L742 6L756 30Z"/><path class="f" d="M742 6V1"/><path class="d" d="M739 30V21a3 3 0 0 1 6 0V30"/><path d="M756 30L770 6L784 30Z"/><path class="f" d="M770 6V1"/><path class="d" d="M767 30V21a3 3 0 0 1 6 0V30"/><path d="M784 30L798 6L812 30Z"/><path class="f" d="M798 6V1"/><path class="d" d="M795 30V21a3 3 0 0 1 6 0V30"/><path d="M812 30L826 6L840 30Z"/><path class="f" d="M826 6V1"/><path class="d" d="M823 30V21a3 3 0 0 1 6 0V30"/><path d="M840 30L854 6L868 30Z"/><path class="f" d="M854 6V1"/><path class="d" d="M851 30V21a3 3 0 0 1 6 0V30"/><path d="M868 30L882 6L896 30Z"/><path class="f" d="M882 6V1"/><path class="d" d="M879 30V21a3 3 0 0 1 6 0V30"/><path d="M896 30L910 6L924 30Z"/><path class="f" d="M910 6V1"/><path class="d" d="M907 30V21a3 3 0 0 1 6 0V30"/><path d="M924 30L938 6L952 30Z"/><path class="f" d="M938 6V1"/><path class="d" d="M935 30V21a3 3 0 0 1 6 0V30"/><path d="M952 30L966 6L980 30Z"/><path class="f" d="M966 6V1"/><path class="d" d="M963 30V21a3 3 0 0 1 6 0V30"/><path d="M980 30L994 6L1008 30Z"/><path class="f" d="M994 6V1"/><path class="d" d="M991 30V21a3 3 0 0 1 6 0V30"/><path d="M1008 30L1022 6L1036 30Z"/><path class="f" d="M1022 6V1"/><path class="d" d="M1019 30V21a3 3 0 0 1 6 0V30"/><path d="M1036 30L1050 6L1064 30Z"/><path class="f" d="M1050 6V1"/><path class="d" d="M1047 30V21a3 3 0 0 1 6 0V30"/><path d="M1064 30L1078 6L1092 30Z"/><path class="f" d="M1078 6V1"/><path class="d" d="M1075 30V21a3 3 0 0 1 6 0V30"/><path d="M1092 30L1106 6L1120 30Z"/><path class="f" d="M1106 6V1"/><path class="d" d="M1103 30V21a3 3 0 0 1 6 0V30"/></svg></div>
  <div class="bdhero"><div class="h-nd"><b>اليوم الوطني السعودي</b><span>نحتفي بمسيرةٍ من العز والفخر لوطننا</span><em><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i><i style="height:12px"></i><i style="height:22px"></i></em></div><div class="h-hj"><b>موسم الحج</b><svg viewBox="0 0 240 40" aria-hidden="true"><path d="M0 40L16 12L32 40Z"/><path d="M34 40L50 12L66 40Z"/><path d="M68 40L84 12L100 40Z"/><path d="M102 40L118 12L134 40Z"/><path d="M136 40L152 12L168 40Z"/><path d="M170 40L186 12L202 40Z"/><path d="M204 40L220 12L236 40Z"/></svg><u></u></div></div>
  <div class="bdg">
   <div class="bdw w0" data-k="0"><svg viewBox="-6 -6 ${MAPD.w + 12} ${MAPD.h + 12}" preserveAspectRatio="xMidYMid meet"><path class="bm-r" d="${MAPD.regions.join("")}"/><path class="bm-b" d="${MAPD.border}"/><g id="bmR"></g></svg></div>
   <div class="bdw w1" data-k="1"><svg viewBox="0 0 200 130"><path class="bg-t" d="M30 110A70 70 0 0 1 170 110"/><path class="bg-v" id="bgV" pathLength="1" d="M30 110A70 70 0 0 1 170 110"/><g id="bgN"><path d="M100 110L100 52" class="bg-n"/></g><circle cx="100" cy="110" r="7" class="bg-c"/></svg></div>
   <div class="bdw w2" data-k="2"><svg viewBox="0 0 200 130" id="bbS">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect class="bb" x="${22 + i * 24}" y="20" width="13" height="92" rx="3"/>`).join("")}<path d="M14 112H186" class="bb-a"/></svg></div>
   <div class="bdw w3" data-k="3"><svg viewBox="0 0 200 130">${[0, 1, 2, 3].map((r) => `<g class="bt-r" transform="translate(0 ${20 + r * 26})"><circle cx="182" cy="8" r="4.500" class="bt-d${r == 1 ? " a" : ""}"/><rect x="${96 - (r % 2) * 14}" y="4" width="${70 + (r % 2) * 14}" height="8" rx="4" class="bt-l"/><rect x="18" y="4" width="${48 + ((r * 17) % 20)}" height="8" rx="4" class="bt-l s"/></g>`).join("")}</svg></div>
   <div class="bdw w4" data-k="4"><i>${ic("fx")}</i><span class="tk">A</span><u>×</u><span class="tk" id="bdTk">B</span><u>÷</u><span class="tk">D</span></div>
  </div></div>
 <div class="bdgh" id="bdgh"></div><svg class="bdcur" id="bdcur" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.500-3 6.500z"/></svg></div>`,
    on: (tl, sc) => {
      const q = (x) => $$(x, sc),
        wrap = $(".bd", sc),
        gh = $("#bdgh", sc),
        cur = $("#bdcur", sc),
        cv = $("#canvas", sc),
        ths = q("#themes button"),
        steps = q(".bds"),
        ws = q(".bdw"),
        bbs = q(".bb"),
        C = MAPD.cities;
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        const rg = $("#bmR", sc);
        ROADS.forEach((r, i) =>
          el(
            "path",
            {
              class: "bm-rt" + (i == 4 ? " on" : ""),
              d: smooth(MAPD.routes[r[0]].map((n) => C[n])),
            },
            rg,
          ),
        );
        $("#themes").addEventListener(
          "click",
          (e) => {
            const b = e.target.closest("button");
            if (b) theme_(b);
          },
          false,
        );
      }
      const theme_ = (b) => {
        ths.forEach((x) => x.setAttribute("aria-pressed", x === b));
        cv.style.setProperty("--tc", b.dataset.c);
        cv.dataset.th = b.dataset.k;
        $("#bdOcc", sc).textContent = b.dataset.k === "def" ? "" : b.dataset.nm;
        if (!still && b.dataset.k !== "def")
          gsap.fromTo(
            $(".bdocc", sc),
            {
              scale: 0.6,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: "back.out(2.2)",
            },
          );
      };
      theme_(ths[0]);
      const step = (i) =>
        steps.forEach((s, k) => {
          s.classList.toggle("lit", k === i);
          s.classList.toggle("done", k < i);
        });
      step(-1);
      const H1 = [0.55, 0.8, 0.4, 0.95, 0.6, 0.72, 0.5],
        H2 = [0.8, 0.5, 0.95, 0.45, 0.85, 0.6, 0.9],
        bars = (H) =>
          gsap.to(bbs, {
            scaleY: (i) => H[i],
            transformOrigin: "50% 100%",
            duration: 0.8,
            ease: "elastic.out(1,.6)",
            stagger: 0.04,
          }),
        gauge = (v, d = 1) => {
          gsap.to("#bgV", {
            strokeDashoffset: 1 - v,
            duration: d,
            ease: "power3.out",
          });
          gsap.to("#bgN", {
            rotation: -90 + 180 * v,
            svgOrigin: "100 110",
            duration: d,
            ease: "elastic.out(1,.6)",
          });
        };
      gsap.set(ws, {
        opacity: 0,
        scale: 0.8,
      });
      ws.forEach((w) => w.classList.remove("in"));
      gsap.set(bbs, {
        scaleY: 0.04,
        transformOrigin: "50% 100%",
      });
      gsap.set("#bgV", {
        strokeDasharray: 1,
        strokeDashoffset: 1,
      });
      gsap.set("#bgN", {
        rotation: -90,
        svgOrigin: "100 110",
      });
      gsap.set([gh, cur], {
        opacity: 0,
      });
      $(".tk.sw", sc).classList.remove("go");
      $("#bdTk", sc).textContent = "B";
      $("#bdTk", sc).classList.remove("hot");
      const R = (e) => {
        const a = wrap.getBoundingClientRect(),
          r = e.getBoundingClientRect(),
          k = a.width / wrap.offsetWidth;
        return {
          x: (r.left - a.left) / k,
          y: (r.top - a.top) / k,
          w: r.width / k,
          h: r.height / k,
        };
      };
      if (still) {
        gsap.set(ws, {
          opacity: 1,
          scale: 1,
        });
        bars(H1);
        gauge(0.62, 0);
        step(3);
        return;
      }
      /* 1 · built from ready components: each one is carried from the shelf to its place and wakes up */
      tl.add(() => step(0), 0.9);
      builderBlocks.forEach((x, i) => {
        const t = 1.1 + i * 0.62,
          chip = q(".bdc")[i],
          w = ws[i];
        tl.add(() => {
          const a = R(chip),
            b = R(w);
          gh.innerHTML = chip.innerHTML;
          gsap.set(gh, {
            x: a.x,
            y: a.y,
            width: a.w,
            height: a.h,
            opacity: 1,
            scale: 1,
          });
          gsap.set(cur, {
            x: a.x + a.w * 0.4,
            y: a.y + a.h * 0.5,
            opacity: 1,
          });
          chip.classList.add("take");
          gsap.to(gh, {
            x: b.x + b.w / 2 - a.w / 2,
            y: b.y + b.h / 2 - a.h / 2,
            duration: 0.44,
            ease: "power2.inOut",
          });
          gsap.to(cur, {
            x: b.x + b.w / 2,
            y: b.y + b.h / 2 + 6,
            duration: 0.44,
            ease: "power2.inOut",
          });
        }, t).add(() => {
          gsap.to(gh, {
            opacity: 0,
            scale: 1.6,
            duration: 0.2,
          });
          w.classList.add("in");
          gsap.to(w, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "elastic.out(1,.55)",
          });
          chip.classList.remove("take");
          if (i == 1) gauge(0.62);
          if (i == 2) bars(H1);
        }, t + 0.46);
      });
      /* 2 · a formula changes without code: one token is swapped and the figures follow */
      const t2 = 1.1 + 5 * 0.62 + 0.5;
      tl.add(() => {
        step(1);
        const a = R($(".tk.sw", sc));
        gsap.to(cur, {
          x: a.x + a.w / 2,
          y: a.y + a.h / 2 + 6,
          duration: 0.5,
          ease: "power2.inOut",
        });
      }, t2)
        .add(() => {
          $(".tk.sw", sc).classList.add("go");
          const k = $("#bdTk", sc);
          k.textContent = "C";
          k.classList.add("hot");
          gsap.fromTo(
            k,
            {
              scale: 1.5,
            },
            {
              scale: 1,
              duration: 0.6,
              ease: "elastic.out(1,.4)",
            },
          );
          gauge(0.86);
          bars(H2);
        }, t2 + 0.7)
        /* 3 · the look changes with the occasion */ .add(() => {
          step(2);
          const a = R(ths[1]);
          gsap.to(cur, {
            x: a.x + a.w / 2,
            y: a.y + a.h / 2 + 6,
            duration: 0.5,
            ease: "power2.inOut",
          });
        }, t2 + 2)
        .add(() => theme_(ths[1]), t2 + 2.6)
        .add(() => {
          const a = R(ths[2]);
          gsap.to(cur, {
            x: a.x + a.w / 2,
            y: a.y + a.h / 2 + 6,
            duration: 0.45,
            ease: "power2.inOut",
          });
        }, t2 + 3.7)
        .add(() => theme_(ths[2]), t2 + 4.2)
        .add(() => {
          const a = R(ths[0]);
          gsap.to(cur, {
            x: a.x + a.w / 2,
            y: a.y + a.h / 2 + 6,
            duration: 0.45,
            ease: "power2.inOut",
          });
        }, t2 + 5.3)
        .add(() => theme_(ths[0]), t2 + 5.8)
        .add(() => {
          gsap.to(cur, {
            opacity: 0,
            duration: 0.4,
          });
          steps.forEach((s) => {
            s.classList.remove("lit");
            s.classList.add("done");
          });
        }, t2 + 6.6);
      deck.loop(".bm-rt.on", {
        strokeDashoffset: -40,
        duration: 1.6,
        ease: "none",
        repeat: -1,
      });
    },
  };
});
