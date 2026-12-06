// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «finale» — منصة واحدة. يعتمد عليها الجميع.
 * Reads from the project JSON: chapters, finaleLink ({ label, href } — the «مدار بلس» link under the closing words)
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, el, ic, still } = deck;
  const { chapters, finaleLink } = deck.data;
  /* 27 close */
  /* finale · v95: the eight stations of the journey rise from the road and take their places on one orbit; the mark closes around them and the road carries on. Same words as before */
  function finale2(tl, sc) {
    const g = $("#fin", sc),
      C = [1215, 432],
      K = 1.8,
      q = (x) => $$(x, sc),
      PXs = (c) => 1500 - c * 175;
    const NP = (i) => {
      const a = ((-90 + i * 45) * Math.PI) / 180;
      return [C[0] + Math.cos(a) * 100 * K, C[1] + Math.sin(a) * 100 * K];
    };
    if (!g.dataset.b) {
      g.dataset.b = 1;
      const df = el("defs", {}, g),
        rg = el(
          "radialGradient",
          {
            id: "f2glow",
          },
          df,
        );
      el(
        "stop",
        {
          offset: "0",
          "stop-color": "#e3c64a",
          "stop-opacity": ".34",
        },
        rg,
      );
      el(
        "stop",
        {
          offset: ".5",
          "stop-color": "#4D7F71",
          "stop-opacity": ".22",
        },
        rg,
      );
      el(
        "stop",
        {
          offset: "1",
          "stop-color": "#4D7F71",
          "stop-opacity": "0",
        },
        rg,
      );
      const lr = el(
        "linearGradient",
        {
          id: "f2road",
          x1: 1,
          y1: 0,
          x2: 0,
          y2: 0,
        },
        df,
      );
      el(
        "stop",
        {
          offset: "0",
          "stop-color": "#B99C16",
          "stop-opacity": "1",
        },
        lr,
      );
      el(
        "stop",
        {
          offset: "1",
          "stop-color": "#B99C16",
          "stop-opacity": "0",
        },
        lr,
      );
      const cp = el(
        "clipPath",
        {
          id: "f2clip",
        },
        df,
      );
      el(
        "rect",
        {
          id: "f2clipr",
          x: 40,
          y: 60,
          width: 150,
          height: 150,
        },
        cp,
      );
      const cr = el(
        "clipPath",
        {
          id: "f2rc",
        },
        df,
      );
      el(
        "circle",
        {
          cx: 120,
          cy: 120,
          r: 98.5,
        },
        cr,
      );
      el(
        "circle",
        {
          id: "f2glo",
          cx: C[0],
          cy: C[1],
          r: 470,
          fill: "url(#f2glow)",
        },
        g,
      );
      /* v182 · a plain wrapper around the mark: GSAP scales it about the mark's centre without touching the mark's own transform */
      const mw = el("g", { id: "f2mkw" }, g);
      const m = el(
        "g",
        {
          id: "f2mk",
          transform: `translate(${C[0] - 120 * K} ${C[1] - 120 * K}) scale(${K})`,
        },
        mw,
      );
      const rw = el(
          "g",
          {
            "clip-path": "url(#f2rc)",
          },
          m,
        ),
        rad = el(
          "g",
          {
            id: "f2radar",
          },
          rw,
        );
      for (let k = 0; k < 26; k++) {
        const a0 = ((-k * 3.2 - 3.3) * Math.PI) / 180,
          a1 = (-k * 3.2 * Math.PI) / 180;
        el(
          "path",
          {
            d: `M120 120L${120 + Math.cos(a0) * 100} ${120 + Math.sin(a0) * 100}A100 100 0 0 1 ${120 + Math.cos(a1) * 100} ${120 + Math.sin(a1) * 100}Z`,
            class: "insw",
            "fill-opacity": (0.26 * Math.pow(1 - k / 26, 1.6)).toFixed(3),
          },
          rad,
        );
      }
      const orb = el(
        "g",
        {
          id: "f2orb",
        },
        m,
      );
      el(
        "circle",
        {
          cx: 120,
          cy: 120,
          r: 142,
          class: "inout",
        },
        orb,
      );
      el(
        "circle",
        {
          cx: 262,
          cy: 120,
          r: 3.4,
          class: "insat",
        },
        orb,
      );
      el(
        "path",
        {
          d: "M120 120L220 120",
          class: "inswl",
        },
        rad,
      );
      [42, 71].forEach((r) =>
        el(
          "circle",
          {
            cx: 120,
            cy: 120,
            r,
            class: "ingrid",
          },
          rw,
        ),
      );
      el(
        "circle",
        {
          id: "f2ring",
          cx: 120,
          cy: 120,
          r: 100,
          pathLength: 1,
        },
        m,
      );
      /* v163 · the same mark as on the first slide: no gold half-arc, the two light runners on the ring, the radar grid */
      const run = el(
        "g",
        {
          id: "f2run",
        },
        m,
      );
      [0, 180].forEach((a) => {
        const qr = el(
          "g",
          {
            transform: `rotate(${a} 120 120)`,
          },
          run,
        );
        el(
          "path",
          {
            d: "M120 20A100 100 0 0 1 151 25",
            class: "inrn",
          },
          qr,
        );
      });
      el(
        "path",
        {
          id: "f2arc",
          pathLength: 1,
          d: "M29.4 77.7A100 100 0 0 1 214 154.2",
        },
        m,
      );
      const pin = el(
        "g",
        {
          id: "f2pin",
        },
        m,
      );
      el(
        "path",
        {
          d: "M112 66C104 57 100 51 100 45A12 12 0 0 1 124 45C124 51 120 57 112 66Z",
        },
        pin,
      );
      el(
        "circle",
        {
          cx: 112,
          cy: 45,
          r: 4.6,
        },
        pin,
      );
      /* v186 · one road. The mark's own road (wide at the top, narrowing and leaning left) and the road that runs on out of the mark
         and off the screen are one piece: same asphalt, same gold edges, one lane line. It sits over the mark and under the stations,
         and a mask along its centre line reveals all of it in one stroke of the pen, from the top of the mark to the edge of the screen */
      const A = (x, y) => `${(C[0] + (x - 120) * K).toFixed(1)} ${(C[1] + (y - 120) * K).toFixed(1)}`;
      const RD = `M${A(93.1, 195.4)}L${A(90, 200)}C${A(56, 250)} 540 770 -40 736`;
      const rm = el("mask", { id: "f2rm", maskUnits: "userSpaceOnUse", x: -200, y: 0, width: 1900, height: 900 }, df);
      el(
        "path",
        { id: "f2rmp", d: `M${A(112, 70)}C${A(106, 114)} ${A(120, 158)} ${A(90, 200)}C${A(56, 250)} 540 770 -40 736`, fill: "none", stroke: "#fff", "stroke-width": 210 },
        rm,
      );
      const road = el("g", { id: "f2rg", mask: "url(#f2rm)" }, g);
      el("path", { class: "f2re", d: RD }, road);
      el("path", { class: "f2rc", d: RD }, road);
      const rd = el("g", { transform: `translate(${C[0] - 120 * K} ${C[1] - 120 * K}) scale(${K})` }, road);
      el("path", { class: "f2mr", d: "M60 70C84 120 108 150 80.3 193.1L99.7 206.9C130 160 132 112 166 70Z" }, rd);
      el("path", { class: "inedge", d: "M60 70C84 120 108 150 80.3 193.1" }, rd);
      el("path", { class: "inedge", d: "M166 70C132 112 130 160 99.7 206.9" }, rd);
      el("path", { id: "f2lane", d: "M112 70C106 114 120 158 90 200" }, rd);
      el("path", { class: "f2rl", id: "f2rl", d: `M${A(90, 200)}C${A(56, 250)} 540 770 -40 736` }, road);
      /* the eight stations, as numbered nodes */
      chapters.forEach((n, i) => {
        const [x, y] = NP(i),
          u = el(
            "g",
            {
              class: "f2n",
              transform: `translate(${x} ${y})`,
            },
            g,
          ),
          b = el(
            "g",
            {
              class: "f2nb",
            },
            u,
          );
        el(
          "circle",
          {
            r: 23,
            class: "f2nc",
          },
          b,
        );
        const t = el(
          "text",
          {
            y: 6,
            "text-anchor": "middle",
            class: "f2nt",
            style: "direction:ltr",
          },
          b,
        );
        t.textContent = "0" + (i + 1);
        const a = ((-90 + i * 45) * Math.PI) / 180,
          l = el(
            "text",
            {
              x: Math.cos(a) * (46 + Math.abs(Math.cos(a)) * n.length * 5.2),
              y: Math.sin(a) * 46 + 6,
              "text-anchor": "middle",
              class: "f2nl",
            },
            u,
          );
        l.textContent = n;
      });
    }
    if (!$(".f2rip", g)) [0, 1].forEach(() => el("circle", { class: "f2rip", cx: C[0], cy: C[1], r: 100 * K + 8 }, g));
    const ns = q(".f2nb"),
      ls = q(".f2nl"),
      ML = Math.ceil($("#f2rmp", sc).getTotalLength()) + 4;
    tl.from(
      "#f2glo",
      {
        opacity: 0,
        scale: 0.4,
        transformOrigin: "50% 50%",
        duration: 1.6,
        ease: "power2.out",
      },
      0,
    )
      /* each station leaves its post on the road below and rises to its place */ .from(
        ns,
        {
          x: (i) => PXs(i) - NP(i)[0],
          y: (i) => 826 - NP(i)[1],
          scale: 0.55,
          duration: 1.25,
          ease: "power3.inOut",
          stagger: 0.11,
        },
        0.3,
      )
      .from(
        ns,
        {
          opacity: 0,
          duration: 0.3,
          stagger: 0.11,
        },
        0.3,
      )
      .from(
        ls,
        {
          opacity: 0,
          duration: 0.5,
          stagger: 0.11,
        },
        1.5,
      )
      .fromTo(
        "#f2ring",
        {
          strokeDashoffset: 1,
        },
        {
          strokeDashoffset: 0,
          duration: 1.3,
          ease: "power2.inOut",
        },
        1.5,
      )
      .from(
        "#f2orb,#f2radar,#f2run",
        {
          opacity: 0,
          duration: 1,
        },
        2.3,
      )
      /* v186 · one stroke of the pen: the road is drawn from the top of the mark, down through its narrow end and on out across the screen */
      .fromTo("#f2rmp", { strokeDasharray: ML, strokeDashoffset: ML }, { strokeDashoffset: 0, duration: 2.6, ease: "power2.inOut" }, 2.6)
      .set("#f2rmp", { clearProps: "strokeDasharray,strokeDashoffset" })
      .from(
        "#f2pin",
        {
          y: -70,
          opacity: 0,
          duration: 0.7,
          ease: "bounce.out",
        },
        3.1,
      )
      .fromTo(
        "#f2arc",
        {
          strokeDashoffset: 1,
        },
        {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power1.inOut",
        },
        3.1,
      )
      /* the words */ .from(
        q(".fw"),
        {
          yPercent: 60,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.6)",
          stagger: 0.16,
        },
        2.6,
      )
      .from(
        q(".f2 .lead"),
        {
          opacity: 0,
          y: 20,
          duration: 0.7,
          ease: "power2.out",
        },
        3.6,
      )
      .from(
        "#fGo",
        {
          scale: 0,
          opacity: 0,
          duration: 0.7,
          ease: "elastic.out(1,.5)",
        },
        4.6,
      )
      .from(
        "#fHint",
        {
          y: 10,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
        },
        5.2,
      );
    /* v182 · the mark is the way in: it wakes under the pointer, and a press drives into the road before the platform opens */
    const en = $("#fEnter", sc);
    if (en && !en.dataset.b) {
      en.dataset.b = 1;
      const mk = $("#f2mkw", sc),
        O = `${C[0]} ${C[1]}`,
        lanes = () => deck.loops.filter((l) => l.targets && [$("#f2lane", sc), $("#f2rl", sc)].includes(l.targets()[0]));
      let hov = null,
        going = false;
      const wake = (on) => {
        if (still) return;
        if (hov) hov.kill();
        lanes().forEach((ln) => gsap.to(ln, { timeScale: on ? 3.2 : 1, duration: 0.6, ease: "power2.out" }));
        hov = gsap
          .timeline()
          .to(mk, { scale: on ? 1.05 : 1, svgOrigin: O, duration: 0.7, ease: on ? "back.out(1.8)" : "power3.out" }, 0)
          .to("#f2pin", { scale: on ? 1.18 : 1, svgOrigin: "112 66", duration: 0.6, ease: on ? "back.out(2.4)" : "power3.out" }, 0)
          .to("#f2glo", { opacity: on ? 1 : 0.7, scale: on ? 1.08 : 1, transformOrigin: "50% 50%", duration: 0.8, ease: "power2.out" }, 0)
          .to("#fGo", { scale: on ? 1.06 : 1, duration: 0.6, ease: on ? "back.out(2)" : "power3.out" }, 0);
        if (on) hov.fromTo(ns, { scale: 1 }, { scale: 1.22, transformOrigin: "50% 50%", duration: 0.16, ease: "power2.out", stagger: 0.07, yoyo: true, repeat: 1 }, 0.05);
      };
      const go = $("#fGo", sc);
      [en, go].forEach((t) => {
        t.addEventListener("pointerenter", () => wake(true));
        t.addEventListener("pointerleave", () => wake(false));
        t.addEventListener("focus", () => wake(true));
        t.addEventListener("blur", () => wake(false));
      });
      go.addEventListener("click", (e) => en.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true })) || e.preventDefault());
      en.addEventListener("click", (e) => {
        if (still || going) return;
        e.preventDefault();
        going = true;
        const open = () => window.open(en.href, "_blank", "noopener");
        /* the camera drives into the road: the mark grows past the frame and softens, the words slip aside; then it eases back for when the viewer returns */
        gsap
          .timeline({
            onComplete: () => {
              going = false;
            },
          })
          .to(mk, { scale: 3.4, svgOrigin: `${C[0]} ${C[1] + 20}`, duration: 0.9, ease: "power3.in" }, 0)
          .to("#fin", { filter: "blur(10px)", duration: 0.9, ease: "power2.in" }, 0)
          .to(".f2n", { opacity: 0, duration: 0.4 }, 0.1)
          .to(".finale.f2, #fGo, #fHint", { opacity: 0, duration: 0.45, ease: "power2.in" }, 0.15)
          .add(open, 0.8)
          .to(mk, { scale: 1, svgOrigin: `${C[0]} ${C[1] + 20}`, duration: 1.1, ease: "power3.out" }, 1.4)
          .to("#fin", { filter: "blur(0px)", duration: 0.8, ease: "power2.out", clearProps: "filter" }, 1.4)
          .to(".f2n, .finale.f2, #fGo, #fHint", { opacity: 1, duration: 0.6, ease: "power2.out" }, 1.7);
      });
    }
    deck.loop("#f2orb", {
      rotation: 360,
      svgOrigin: "120 120",
      duration: 44,
      ease: "none",
      repeat: -1,
    });
    deck.loop("#f2run", {
      rotation: -360,
      svgOrigin: "120 120",
      duration: 9,
      ease: "none",
      repeat: -1,
    });
    gsap.set("#f2radar", {
      rotation: -90,
      svgOrigin: "120 120",
    });
    deck.loop("#f2radar", {
      rotation: 270,
      svgOrigin: "120 120",
      duration: 7,
      ease: "none",
      repeat: -1,
    });
    deck.loop("#f2lane", {
      strokeDashoffset: -40,
      duration: 1.6,
      ease: "none",
      repeat: -1,
    });
    deck.loop("#f2rl", {
      strokeDashoffset: -72,
      duration: 1.6,
      ease: "none",
      repeat: -1,
    });
    if (!still)
      ns.forEach((u, i) =>
        deck.loops.push(
          gsap
            .timeline({
              repeat: -1,
              delay: 7 + (i * 7) / 8,
            })
            .to(u, {
              scale: 1.2,
              transformOrigin: "50% 50%",
              duration: 0.18,
              ease: "power2.out",
            })
            .to(u, {
              scale: 1,
              duration: 0.6,
              ease: "elastic.out(1,.4)",
            })
            .to(
              {},
              {
                duration: 7 - 0.78,
              },
            ),
        ),
      );
    deck.loop("#f2glo", {
      opacity: 0.7,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
    /* v182 · «you can press this»: once the mark has settled, a ring ripples out of it every few seconds and the pin bobs, like a map pin waiting to be tapped */
    if (!still) {
      q(".f2rip").forEach((r, i) =>
        deck.loops.push(
          gsap.fromTo(r, { scale: 0.98, opacity: 0.75, transformOrigin: "50% 50%" }, { scale: 1.32, opacity: 0, duration: 2.6, ease: "power2.out", repeat: -1, repeatDelay: 0.6, delay: 6.5 + i * 1.6 }),
        ),
      );
      deck.loop("#f2pin", { y: -6, duration: 1.1, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 6 });
    }
  }
  function finale(tl, sc) {
    const g = $("#fin", sc),
      V = [800, 470],
      Y = 320,
      HX = 476,
      edge = (p, s) => [V[0] + s * (8 + HX * p), V[1] + Y * p];
    if (!g.dataset.b) {
      g.dataset.b = 1;
      g.innerHTML = `<defs><radialGradient id="fGlow"><stop offset="0" stop-color="#f6e58a" stop-opacity=".95"/><stop offset=".35" stop-color="#e3c64a" stop-opacity=".38"/><stop offset="1" stop-color="#e3c64a" stop-opacity="0"/></radialGradient><linearGradient id="fRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3a37"/><stop offset="1" stop-color="#141b19"/></linearGradient><clipPath id="fSky"><rect x="0" y="0" width="1600" height="${V[1]}"/></clipPath></defs>
     <g clip-path="url(#fSky)"><g id="fRays">${[...Array(13)].map((_, i) => `<path d="M${V[0]} ${V[1]}L${V[0] + Math.cos(Math.PI * (1 + i / 12)) * 1100} ${V[1] + Math.sin(Math.PI * (1 + i / 12)) * 1100}" stroke="#e3c64a" stroke-opacity="${i % 2 ? 0.16 : 0.28}" stroke-width="${i % 2 ? 2 : 3.5}"/>`).join("")}</g><circle id="fSun" cx="${V[0]}" cy="${V[1]}" r="330" fill="url(#fGlow)"/></g>
     <path id="fHz" d="M0 ${V[1]}H1600" stroke="#B99C16" stroke-opacity=".55" stroke-width="2"/>
     <g id="fRd"><path d="M${V[0] - 8} ${V[1]}L${V[0] + 8} ${V[1]}L${V[0] + 8 + HX} ${V[1] + Y}L${V[0] - 8 - HX} ${V[1] + Y}Z" fill="url(#fRoad)"/><path d="M${V[0] - 8} ${V[1]}L${V[0] - 8 - HX} ${V[1] + Y}M${V[0] + 8} ${V[1]}L${V[0] + 8 + HX} ${V[1] + Y}" stroke="#B99C16" stroke-width="4" stroke-linecap="round"/><g id="fDash">${[...Array(7)].map(() => '<path fill="#f3f1e8" fill-opacity=".8"/>').join("")}</g></g>
     <g id="fSigns">${chapters
       .slice(1)
       .map(
         (n, i) =>
           `<g class="fsg" opacity="0"><path d="M0 0V-46" stroke="#8a9391" stroke-width="5" stroke-linecap="round"/><rect x="-112" y="-108" width="224" height="66" rx="10" fill="#35594f" stroke="#f3f1e8" stroke-width="3"/><text x="-100" y="-86" text-anchor="start" font-size="15" font-weight="900" fill="#f0d968" style="direction:ltr">0${i + 2}</text><text x="0" y="-58" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">${n}</text></g>`,
       )
       .join("")}</g>
     <g id="fCar"><ellipse cx="0" cy="6" rx="64" ry="8" fill="#000" opacity=".4"/><rect x="-52" y="-44" width="104" height="46" rx="12" fill="#e3c64a" stroke="#8a7308" stroke-width="2"/><path d="M-38 -44L-28 -70H28L38 -44Z" fill="#35594f" stroke="#8a7308" stroke-width="2"/><rect x="-46" y="-30" width="18" height="9" rx="3" fill="#ff5a4d"/><rect x="28" y="-30" width="18" height="9" rx="3" fill="#ff5a4d"/><rect x="-16" y="-20" width="32" height="12" rx="2" fill="#f3f1e8"/><rect x="-50" y="-2" width="20" height="12" rx="4" fill="#0c1211"/><rect x="30" y="-2" width="20" height="12" rx="4" fill="#0c1211"/></g>`;
    }
    const sg = $$(".fsg", g),
      ds = $$("#fDash path", g),
      W = $$(".fw", sc);
    const dash = (t) =>
      ds.forEach((d, k) => {
        const a = (k / ds.length + t) % 1,
          p0 = a * a,
          p1 = Math.min(1, (a + 0.06) * (a + 0.06)),
          y0 = V[1] + Y * p0,
          y1 = V[1] + Y * p1,
          w0 = 1 + 11 * p0,
          w1 = 1 + 11 * p1;
        d.setAttribute("d", `M${V[0] - w0} ${y0}L${V[0] + w0} ${y0}L${V[0] + w1} ${y1}L${V[0] - w1} ${y1}Z`);
      });
    dash(0);
    const car = (p) => {
      const q = p * p;
      $("#fCar", g).setAttribute("transform", `translate(${V[0] + 140 * q} ${V[1] + Y * q - 4}) scale(${0.06 + 1.25 * q})`);
    };
    car(0.93);
    gsap.set("#fSun", {
      scale: 0,
      transformOrigin: "50% 50%",
      opacity: 1,
    });
    gsap.set("#fRays", {
      opacity: 0,
      rotation: 0,
      svgOrigin: V.join(" "),
    });
    gsap.set("#fRd", {
      opacity: 1,
    });
    gsap.set("#fCar", {
      opacity: 1,
    });
    gsap.set(W, {
      opacity: 0,
      scale: 2.6,
      filter: "blur(14px)",
      transformOrigin: "50% 60%",
    });
    gsap.set($$(".fl", sc), {
      opacity: 0,
      y: 26,
    });
    gsap.set("#fGo", {
      opacity: 0,
      scale: 0.5,
    });
    tl.from(
      "#fHz",
      {
        scaleX: 0,
        transformOrigin: "50% 50%",
        duration: 0.8,
        ease: "power2.out",
      },
      0.2,
    )
      .from(
        "#fRd",
        {
          opacity: 0,
          duration: 0.6,
        },
        0.5,
      )
      .from(
        "#fCar",
        {
          opacity: 0,
          duration: 0.4,
        },
        0.7,
      );
    sg.forEach((x, i) => {
      const s = i % 2 ? 1 : -1,
        o = {
          p: 0.02,
        };
      tl.to(
        o,
        {
          p: 1.12,
          duration: 1.7,
          ease: "power1.in",
          onUpdate() {
            const q = o.p * o.p,
              [ex, ey] = edge(q, s);
            x.setAttribute("transform", `translate(${ex + s * (16 + 110 * q)} ${ey}) scale(${0.16 + 1.75 * q})`);
            x.setAttribute("opacity", o.p < 0.12 ? o.p / 0.12 : o.p > 1 ? Math.max(0, 1 - (o.p - 1) / 0.12) : 1);
          },
        },
        0.9 + i * 0.5,
      );
    });
    const T = 0.9 + sg.length * 0.5 + 0.7,
      co = {
        p: 0.93,
      };
    tl.to(
      co,
      {
        p: 0.03,
        duration: 2.2,
        ease: "power2.inOut",
        onUpdate: () => car(co.p),
      },
      T - 0.2,
    )
      .to(
        "#fCar",
        {
          opacity: 0,
          duration: 0.3,
        },
        T + 1.8,
      )
      .to(
        "#fSun",
        {
          scale: 1,
          duration: 1.6,
          ease: "power3.out",
        },
        T + 1.5,
      )
      .to(
        "#fRays",
        {
          opacity: 1,
          duration: 1.2,
        },
        T + 1.9,
      )
      .to(
        W,
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.75,
          stagger: 0.5,
          ease: "expo.out",
        },
        T + 2.1,
      )
      .to(
        $$(".fl", sc),
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        T + 3.9,
      )
      .to(
        "#fGo",
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(2.4)",
        },
        T + 4.6,
      );
    const d0 = {
      t: 0,
    };
    deck.loop(d0, {
      t: 1,
      duration: 1.5,
      ease: "none",
      repeat: -1,
      onUpdate: () => dash(1 - d0.t),
    });
    deck.loop("#fRays", {
      rotation: 6,
      duration: 7,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    deck.loop("#fSun", {
      opacity: 0.86,
      duration: 2.6,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: T + 3.2,
    });
  }
  return {
    on: finale2,
    raw: `<svg id="fin" viewBox="0 0 1600 900" aria-hidden="true"></svg><div class="finale f2"><h1><span class="fw">منصة</span> <em class="fw">واحدة.</em><br><span class="fw">يعتمد عليها الجميع.</span></h1><p class="lead fl">من فكرة… إلى عصب العمليات التشغيلية للهيئة</p>${finaleLink ? `<a class="fgo" id="fGo" href="${finaleLink.href}" target="_blank" rel="noopener">والطريق مستمر${ic("link")}</a><small class="fhint" id="fHint">${finaleLink.enter || "اضغط الزر أو الشعار للدخول إلى"} ${finaleLink.label}</small>` : `<span class="fgo" id="fGo">والطريق مستمر</span>`}</div>${finaleLink ? `<a class="fenter" id="fEnter" href="${finaleLink.href}" target="_blank" rel="noopener" aria-label="${finaleLink.enter || "الدخول إلى"} ${finaleLink.label}"><i class="fdisc"></i></a>` : ""}`,
  };
});
