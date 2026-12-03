// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «intro»
 * Reads from the project JSON: platformUnits
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, el, still } = deck;
  const { platformUnits } = deck.data;
  const MAPD = deck.assets.map;
  deck.MAPD = MAPD;
  /* v127 · the platform is geospatial: wherever its node is drawn it carries the Kingdom's map over a globe graticule */
  let gisN = 0;
  const gisIn = (cx, cy, r) => {
    const id = "gisc" + gisN++,
      k = (1.5 * r) / MAPD.w,
      ox = cx - (MAPD.w * k) / 2,
      oy = cy - (MAPD.h * k) / 2;
    return `<g class="gis" pointer-events="none"><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#${id})">${[0.36, 0.7].map((q) => `<ellipse class="gisg" cx="${cx}" cy="${cy}" rx="${q * r}" ry="${r}"/>`).join("")}<path class="gisg" d="M${cx} ${cy - r}V${cy + r}${[-0.6, -0.3, 0, 0.3, 0.6].map((q) => `M${cx - r} ${cy + q * r}H${cx + r}`).join("")}"/><g transform="translate(${ox} ${oy}) scale(${k})">${MAPD.regions.map((d) => `<path class="gism" d="${d}"/>`).join("")}</g></g></g>`;
  };
  deck.gisIn = gisIn;
  /* intro · مدار بلس: the mark, the name and what the platform is, in the words of the logo file */
  const MUI = ["cop", "gear", "road", "helmet", "shield", "eye", "bell", "chart"];
  return {
    on: intro,
    raw: `<svg id="intro" viewBox="0 0 1600 900" aria-hidden="true"></svg>
<div class="intx"><div class="mwrow"><span class="mwm" role="img" aria-label="مدار بلس"><span class="mw1">مد</span><svg class="mwa" viewBox="0 0 70 232" aria-hidden="true"><circle class="mwa-d" cx="35" cy="17" r="15"/><g class="mwa-r"><path d="M27 48h16l19 184H8z"/><path class="mwa-l" d="M35 60V224"/></g></svg><span class="mw2">ر</span><em class="mwp">بلس</em></span></div><div class="mlat">MADAR <b>PLUS</b></div><i class="mrule"></i>
<p class="mdesc">المنصة الموحدة لإدارة وتشغيل الطرق</p><p class="mdesc-en">Unified Road Management &amp; Operations Platform</p>
<p class="mtag"><span>من الميدان إلى القرار</span><i></i><span dir="ltr">From Field to Decision</span></p></div>`,
  };
  function intro(tl, sc) {
    const g = $("#intro", sc),
      C = [1140, 452],
      K = 1.9,
      q = (x) => $$(x, sc);
    if (!g.dataset.b) {
      g.dataset.b = 1;
      const df = el("defs", {}, g),
        rg = el(
          "radialGradient",
          {
            id: "inglow",
          },
          df,
        );
      el(
        "stop",
        {
          offset: "0",
          "stop-color": "#4D7F71",
          "stop-opacity": ".55",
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
      const cp = el(
        "clipPath",
        {
          id: "inclip",
        },
        df,
      );
      el(
        "rect",
        {
          id: "inclipr",
          x: 40,
          y: 60,
          width: 150,
          height: 150,
        },
        cp,
      );
      el(
        "circle",
        {
          id: "inglo",
          cx: C[0],
          cy: C[1],
          r: 430,
          fill: "url(#inglow)",
        },
        g,
      );
      const pg = el(
        "g",
        {
          id: "inpts",
        },
        g,
      );
      let seed = 11;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 56; i++) {
        const a = (i / 56) * Math.PI * 2,
          c = el(
            "circle",
            {
              cx: C[0] + Math.cos(a) * 100 * K,
              cy: C[1] + Math.sin(a) * 100 * K,
              r: 2.2 + rnd() * 2.6,
              class: i % 5 ? "inp" : "inp gold",
            },
            pg,
          );
        c._from = {
          x: (rnd() - 0.5) * 1700 - (C[0] - 800) * 0.6,
          y: (rnd() - 0.5) * 900,
        };
      }
      const m = el(
        "g",
        {
          id: "inmk",
          transform: `translate(${C[0] - 120 * K} ${C[1] - 120 * K}) scale(${K})`,
        },
        g,
      );
      const orb = el(
        "g",
        {
          id: "inorb",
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
      const cr = el(
        "clipPath",
        {
          id: "inrclip",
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
      const rw = el(
          "g",
          {
            "clip-path": "url(#inrclip)",
          },
          m,
        ),
        rad = el(
          "g",
          {
            id: "inradar",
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
            "fill-opacity": (0.3 * Math.pow(1 - k / 26, 1.6)).toFixed(3),
          },
          rad,
        );
      }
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
          id: "inring",
          cx: 120,
          cy: 120,
          r: 100,
          pathLength: 1,
        },
        m,
      );
      const run = el(
        "g",
        {
          id: "inrun",
        },
        m,
      );
      [0, 180].forEach((a) => {
        const q = el(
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
          q,
        );
      });
      el(
        "path",
        {
          id: "inarc",
          pathLength: 1,
          d: "M29.4 77.7A100 100 0 0 1 214 154.2",
        },
        m,
      );
      el(
        "circle",
        {
          id: "inarch",
          r: 6.5,
          cx: 29.4,
          cy: 77.7,
        },
        m,
      );
      const rd = el(
        "g",
        {
          "clip-path": "url(#inclip)",
        },
        m,
      );
      el(
        "path",
        {
          id: "inroad",
          d: "M60 196C78 150 130 130 138 70L150 70C150 128 122 154 166 196Z",
        },
        rd,
      );
      el(
        "path",
        {
          class: "inedge",
          d: "M60 196C78 150 130 130 138 70",
        },
        rd,
      );
      el(
        "path",
        {
          class: "inedge",
          d: "M150 70C150 128 122 154 166 196",
        },
        rd,
      );
      el(
        "path",
        {
          id: "inlane",
          d: "M112 196C106 156 134 134 144 74",
        },
        rd,
      );
      const pin = el(
        "g",
        {
          id: "inpin",
        },
        m,
      );
      el(
        "path",
        {
          d: "M144 66C136 57 132 51 132 45A12 12 0 0 1 156 45C156 51 152 57 144 66Z",
        },
        pin,
      );
      el(
        "circle",
        {
          cx: 144,
          cy: 45,
          r: 4.6,
        },
        pin,
      );
      platformUnits.forEach((n, i) => {
        const a = ((-90 + i * 45) * Math.PI) / 180,
          cx = 120 + Math.cos(a) * 100,
          cy = 120 + Math.sin(a) * 100,
          r = 131 + 19 * Math.abs(Math.cos(a)),
          u = el(
            "g",
            {
              class: "inu",
            },
            m,
          ),
          bd = el(
            "g",
            {
              class: "inub",
            },
            u,
          );
        el(
          "circle",
          {
            cx,
            cy,
            r: 12.5,
            class: "inud",
          },
          bd,
        );
        bd.insertAdjacentHTML("beforeend", AIC(MUI[i], cx, cy, "currentColor", 0.62, 2.3));
        const t = el(
          "text",
          {
            x: 120 + Math.cos(a) * r,
            y: 120 + Math.sin(a) * (r - 3) + 4,
            "text-anchor": "middle",
            class: "inut",
          },
          u,
        );
        t.textContent = n;
      });
    }
    const pts = $$(".inp", g),
      units = $$(".inub", g),
      arcP = $("#inarc", g),
      arcL = arcP.getTotalLength(),
      arcH = $("#inarch", g),
      arcO = {
        t: 0,
      },
      arcPut = () => {
        const p = arcP.getPointAtLength(arcO.t * arcL);
        arcH.setAttribute("cx", p.x);
        arcH.setAttribute("cy", p.y);
      };
    tl.from(
      "#inglo",
      {
        opacity: 0,
        scale: 0.5,
        transformOrigin: "50% 50%",
        duration: 1.6,
        ease: "power2.out",
      },
      0,
    )
      /* scattered points gather onto one orbit */ .from(
        pts,
        {
          x: (i) => pts[i]._from.x,
          y: (i) => pts[i]._from.y,
          duration: 1.5,
          ease: "power3.inOut",
          stagger: {
            each: 0.008,
            from: "random",
          },
        },
        0.15,
      )
      .from(
        pts,
        {
          opacity: 0,
          duration: 0.4,
          stagger: {
            each: 0.008,
            from: "random",
          },
        },
        0.15,
      )
      .fromTo(
        "#inring",
        {
          strokeDashoffset: 1,
        },
        {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.inOut",
        },
        1.25,
      )
      .to(
        pts,
        {
          opacity: 0,
          scale: 0,
          transformOrigin: "50% 50%",
          duration: 0.5,
          stagger: {
            each: 0.006,
            from: "random",
          },
        },
        1.75,
      )
      .from(
        "#inorb",
        {
          opacity: 0,
          scale: 0.7,
          svgOrigin: "120 120",
          duration: 1,
          ease: "power2.out",
        },
        1.7,
      )
      /* the eight units take their places on it */ .from(
        "#inradar,.ingrid",
        {
          opacity: 0,
          duration: 1,
        },
        1.9,
      )
      .from(
        $$(".inub", g),
        {
          scale: 0,
          transformOrigin: "50% 50%",
          duration: 0.75,
          ease: "elastic.out(1.1,.42)",
          stagger: 0.2,
        },
        2.1,
      )
      .from(
        $$(".inut", g),
        {
          opacity: 0,
          y: 6,
          duration: 0.4,
          stagger: 0.2,
        },
        2.3,
      )
      .from(
        "#inrun",
        {
          opacity: 0,
          duration: 0.8,
        },
        3.8,
      )
      /* the road rises from the field to the decision */ .fromTo(
        "#inclipr",
        {
          attr: {
            y: 200,
            height: 0,
          },
        },
        {
          attr: {
            y: 60,
            height: 150,
          },
          duration: 0.9,
          ease: "power2.out",
        },
        2.5,
      )
      .from(
        "#inpin",
        {
          y: -70,
          opacity: 0,
          duration: 0.7,
          ease: "bounce.out",
        },
        3.2,
      )
      /* the gold arc starts from a point and unrolls to its end, led by a bright head */ .fromTo(
        "#inarc",
        {
          strokeDashoffset: 1,
        },
        {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: "power1.inOut",
        },
        3.6,
      )
      .fromTo(
        arcO,
        {
          t: 0,
        },
        {
          t: 1,
          duration: 2.2,
          ease: "power1.inOut",
          onUpdate: arcPut,
        },
        3.6,
      )
      .fromTo(
        "#inarch",
        {
          opacity: 0,
          scale: 0,
          transformOrigin: "50% 50%",
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "back.out(3)",
        },
        3.4,
      )
      .to(
        "#inarch",
        {
          opacity: 0,
          scale: 2.4,
          duration: 0.5,
        },
        5.8,
      )
      /* the name */ .from(
        q(".mw1,.mw2"),
        {
          yPercent: 45,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.6)",
          stagger: 0.14,
        },
        2.5,
      )
      .from(
        q(".mwa-r"),
        {
          scaleY: 0,
          transformOrigin: "50% 100%",
          duration: 0.8,
          ease: "back.out(1.4)",
        },
        2.75,
      )
      .from(
        q(".mwa-d"),
        {
          scale: 0,
          transformOrigin: "50% 50%",
          duration: 0.7,
          ease: "elastic.out(1,.4)",
        },
        3.35,
      )
      .from(
        q(".mwp"),
        {
          opacity: 0,
          x: 30,
          duration: 0.5,
          ease: "power2.out",
        },
        3.45,
      )
      .from(
        q(".mlat"),
        {
          opacity: 0,
          letterSpacing: "44px",
          duration: 0.9,
          ease: "power2.out",
        },
        3.4,
      )
      .from(
        q(".mrule"),
        {
          scaleX: 0,
          duration: 0.7,
          ease: "power2.out",
        },
        3.75,
      )
      .from(
        q(".mdesc,.mdesc-en,.mtag"),
        {
          opacity: 0,
          y: 22,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.16,
        },
        3.9,
      );
    deck.loop("#inorb", {
      rotation: 360,
      svgOrigin: "120 120",
      duration: 44,
      ease: "none",
      repeat: -1,
    });
    /* the radar turns; each unit answers as the beam passes it; two lights keep running round the ring */
    const SW = 7;
    gsap.set("#inradar", {
      rotation: -90,
      svgOrigin: "120 120",
    });
    deck.loop("#inradar", {
      rotation: 270,
      svgOrigin: "120 120",
      duration: SW,
      ease: "none",
      repeat: -1,
    });
    deck.loop("#inrun", {
      rotation: -360,
      svgOrigin: "120 120",
      duration: 9,
      ease: "none",
      repeat: -1,
    });
    if (!still)
      units.forEach((u, i) => {
        deck.loops.push(
          gsap
            .timeline({
              repeat: -1,
              delay: SW + (i * SW) / 8,
            })
            .to(u, {
              scale: 1.28,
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
                duration: SW - 0.78,
              },
            ),
        );
      });
    deck.loop("#inlane", {
      strokeDashoffset: -40,
      duration: 1.6,
      ease: "none",
      repeat: -1,
    });
    deck.loop(q(".mwa-l"), {
      strokeDashoffset: -56,
      duration: 1.6,
      ease: "none",
      repeat: -1,
    });
    deck.loop("#inglo", {
      opacity: 0.7,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  }
});
