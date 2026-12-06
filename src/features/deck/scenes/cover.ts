// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «cover»
 * Reads from the project JSON: —
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, I, el, gisIn } = deck;
  /* 0 cover */
  return {
    on: hero,
    raw: `<svg id="hero" viewBox="0 0 1600 900" aria-hidden="true"></svg>
<div class="wrap"><div class="eyebrow" data-in>رحلة المنصة الموحّدة متضمنة مركز القيادة والتحكم</div><h1 class="words">من مصادر متفرقة… إلى <em>مصدر واحد للمعلومات</em></h1><p class="lead" data-in>تشتت المعلومات في أنظمة متفرقة ساعد في ولادة فكرة المنصة الموحّدة التي يرى منها متخذ القرار الصورة كاملة. وهذه رحلتها من الفكرة إلى التطبيق العملي.</p></div>`,
  };
  function hero(tl, sc) {
    const g = $("#hero", sc),
      N = [640, 648],
      SRC = [
        ["cam", "الكاميرات", 250, 215],
        ["bars", "العدادات", 500, 170],
        ["warn", "الحوادث", 240, 385],
        ["chart", "الأرصاد", 455, 360],
        ["truck", "الشحن والموازين", 265, 555],
        ["tool", "المقاولون", 330, 715],
        ["road", "سجل الأصول", 548, 746],
      ],
      HW = "M640 648 C 800 648 860 706 1040 706 S 1490 690 1562 800 V 840";
    if (!g.dataset.b) {
      g.dataset.b = 1;
      const gl = el(
        "g",
        {
          id: "hsrc",
        },
        g,
      );
      SRC.forEach((s, i) => {
        const [k, n, x, y] = s,
          dx = N[0] - x,
          dy = N[1] - y,
          d = `M${x} ${y} C ${x + dx * 0.45} ${y + dy * 0.05} ${N[0] - 170} ${N[1] - dy * 0.08} ${N[0]} ${N[1]}`;
        el(
          "path",
          {
            class: "hroad",
            d,
            fill: "none",
            stroke: "var(--track)",
            "stroke-width": 20,
            "stroke-linecap": "round",
          },
          gl,
        );
        el(
          "path",
          {
            class: "hline",
            id: "hp" + i,
            d,
            fill: "none",
            stroke: "var(--gold-hi)",
            "stroke-width": 2.5,
            "stroke-dasharray": "12 12",
          },
          gl,
        );
      });
      el(
        "path",
        {
          id: "hwA",
          d: HW,
          fill: "none",
          stroke: "#B99C16",
          "stroke-width": 58,
          "stroke-linecap": "round",
        },
        g,
      );
      el(
        "path",
        {
          id: "hwB",
          d: HW,
          fill: "none",
          stroke: "#1b2522",
          "stroke-width": 50,
          "stroke-linecap": "round",
        },
        g,
      );
      el(
        "path",
        {
          id: "hwC",
          d: HW,
          fill: "none",
          stroke: "#f3f1e8",
          "stroke-opacity": 0.7,
          "stroke-width": 3.5,
          "stroke-dasharray": "26 22",
        },
        g,
      );
      const dots = el(
        "g",
        {
          id: "hdots",
        },
        g,
      );
      SRC.forEach((s, i) =>
        el(
          "circle",
          {
            id: "hd" + i,
            r: 6,
            fill: "var(--gold-hi)",
            opacity: 0,
          },
          dots,
        ),
      );
      [0, 1, 2].forEach((i) =>
        el(
          "circle",
          {
            id: "hh" + i,
            r: 9,
            fill: "#e3c64a",
            opacity: 0,
          },
          dots,
        ),
      );
      SRC.forEach((s, i) => {
        const [k, n, x, y] = s,
          w = n.length * 12.5 + 78,
          c = el(
            "g",
            {
              class: "hchip",
            },
            g,
          );
        el(
          "rect",
          {
            x: -w / 2,
            y: -28,
            width: w,
            height: 56,
            rx: 28,
            fill: "var(--panel)",
            stroke: "rgba(var(--ink-rgb),0.46)",
            "stroke-width": 1.5,
          },
          c,
        );
        el(
          "circle",
          {
            cx: w / 2 - 28,
            cy: 0,
            r: 20,
            fill: "#35594f",
          },
          c,
        );
        const ig = el(
          "g",
          {
            transform: `translate(${w / 2 - 40} -12)`,
            fill: "none",
            stroke: "#fff",
            "stroke-width": 1.7,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          },
          c,
        );
        ig.innerHTML = I[k];
        const t = el(
          "text",
          {
            x: w / 2 - 58,
            y: 7,
            "text-anchor": "start",
            "font-size": 20,
            "font-weight": 700,
            fill: "var(--ink)",
          },
          c,
        );
        t.textContent = n;
      });
      const sg = el(
        "g",
        {
          id: "hsign",
        },
        g,
      );
      el(
        "path",
        {
          d: "M1085 640V684M1295 640V684",
          stroke: "#76777A",
          "stroke-width": 6,
        },
        sg,
      );
      el(
        "rect",
        {
          x: 1060,
          y: 584,
          width: 260,
          height: 60,
          rx: 10,
          fill: "#4E738A",
          stroke: "#fff",
          "stroke-width": 3,
        },
        sg,
      );
      const st = el(
        "text",
        {
          x: 1190,
          y: 623,
          "text-anchor": "middle",
          "font-size": 24,
          "font-weight": 900,
          fill: "#fff",
        },
        sg,
      );
      st.textContent = "قرار من مكان واحد";
      const nd = el(
        "g",
        {
          id: "hnode",
        },
        g,
      );
      el(
        "circle",
        {
          id: "hring",
          cx: N[0],
          cy: N[1],
          r: 66,
          fill: "none",
          stroke: "var(--gold-hi)",
          "stroke-width": 3,
        },
        nd,
      );
      el(
        "circle",
        {
          cx: N[0],
          cy: N[1],
          r: 62,
          fill: "#4D7F71",
          stroke: "#e3c64a",
          "stroke-width": 5,
        },
        nd,
      );
      nd.insertAdjacentHTML("beforeend", gisIn(N[0], N[1], 59));
      /* v133 · the name sits above the node, so the map inside it stays clear */
      const n1 = el(
        "text",
        {
          x: N[0] + 80,
          y: N[1] - 76,
          "text-anchor": "middle",
          "font-size": 26,
          "font-weight": 900,
          fill: "#fff",
        },
        nd,
      );
      n1.innerHTML = 'المنصة <tspan fill="#f0d968">الموحّدة</tspan>';
      el(
        "path",
        {
          d: `M${N[0] + 44} ${N[1] - 52}L${N[0] + 58} ${N[1] - 66}`,
          stroke: "#f0d968",
          "stroke-width": 2,
          "stroke-linecap": "round",
          fill: "none",
        },
        nd,
      );
      const idea = el(
        "g",
        {
          id: "hidea",
        },
        g,
      );
      el(
        "circle",
        {
          cx: N[0],
          cy: N[1],
          r: 50,
          fill: "#e3c64a",
          stroke: "#fff3b0",
          "stroke-width": 3,
        },
        idea,
      );
      const it = el(
        "text",
        {
          x: N[0],
          y: N[1] + 8,
          "text-anchor": "middle",
          "font-size": 22,
          "font-weight": 900,
          fill: "#1a1a12",
        },
        idea,
      );
      it.textContent = "الفكرة";
      el("defs", {}, g).innerHTML =
        '<radialGradient id="hGlow"><stop offset="0" stop-color="#f6e58a" stop-opacity=".75"/><stop offset=".45" stop-color="#e3c64a" stop-opacity=".22"/><stop offset="1" stop-color="#e3c64a" stop-opacity="0"/></radialGradient><linearGradient id="hGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".6" stop-color="#f3dc6a"/><stop offset="1" stop-color="#cfae22"/></linearGradient><linearGradient id="hBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d9685"/><stop offset="1" stop-color="#27443c"/></linearGradient><linearGradient id="hHead" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fb5a5"/><stop offset="1" stop-color="#35594f"/></linearGradient>';
      const th = el(
        "g",
        {
          id: "hthink",
        },
        g,
      );
      th.innerHTML =
        SRC.map(
          (s) =>
            `<path class="hlook" d="M${N[0]} ${N[1] - 22}L${s[2]} ${s[3]}" stroke="var(--gold-hi)" stroke-width="1.6" stroke-dasharray="3 7" stroke-linecap="round"/>`,
        ).join("") +
        `<g id="hman"><ellipse cx="0" cy="2" rx="62" ry="7" fill="#000" opacity=".35"/><path d="M-56 0C-56 -34 -30 -46 0 -46C30 -46 56 -34 56 0Z" fill="url(#hBody)" stroke="#e3c64a" stroke-opacity=".55" stroke-width="1.5"/><path d="M-9 -46L0 -34L9 -46" fill="none" stroke="#e3c64a" stroke-opacity=".7" stroke-width="2" stroke-linejoin="round"/><g id="hhead"><rect x="-8" y="-58" width="16" height="16" rx="6" fill="#35594f"/><circle cx="0" cy="-76" r="24" fill="url(#hHead)" stroke="#e3c64a" stroke-opacity=".6" stroke-width="1.5"/></g><path d="M40 -8L22 -46" stroke="url(#hBody)" stroke-width="15" stroke-linecap="round"/><path d="M40 -8L22 -46" fill="none" stroke="#e3c64a" stroke-opacity=".35" stroke-width="1"/><circle cx="20" cy="-52" r="8.5" fill="#7fb5a5" stroke="#e3c64a" stroke-opacity=".6" stroke-width="1.2"/></g>` +
        [
          [684, 538, 5],
          [704, 510, 7.5],
          [688, 476, 10],
        ]
          .map(
            (d, i) =>
              `<circle class="hdot" cx="${d[0]}" cy="${d[1]}" r="${d[2]}" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="2"/>`,
          )
          .join("") +
        `<g id="hbulb"><circle id="hglow" r="92" fill="url(#hGlow)"/><g id="hrays">${[...Array(10)].map((_, i) => `<path d="M0 -50V-66" transform="rotate(${i * 36})" stroke="#f0d968" stroke-width="3.5" stroke-linecap="round"/>`).join("")}</g><path d="M-24 -8a24 24 0 1148 0c0 10-7 15-10 22v7h-28v-7c-3-7-10-12-10-22z" fill="url(#hGlass)" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/><path d="M-8 6l4-14 4 9 4-9 4 14" fill="none" stroke="#B99C16" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13 -22a16 16 0 0110-8" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/><rect x="-13" y="22" width="26" height="6" rx="2" fill="#5d6466"/><rect x="-11" y="29" width="22" height="5" rx="2" fill="#454c4e"/><path d="M-6 35h12l-3 5h-6z" fill="#2c3436"/></g>` +
        `<g id="heur"><path d="M564 428l16 9-16 7z" fill="#e3c64a"/><rect x="440" y="414" width="128" height="46" rx="23" fill="#e3c64a"/><text x="504" y="445" text-anchor="middle" font-size="23" font-weight="900" fill="#1a1a12">وجدتها!</text></g>`;
    }
    const chips = $$(".hchip", g),
      lines = $$(".hline", g),
      roads = $$(".hroad", g),
      R = [-9, 7, 6, -8, 10, -6, 8];
    chips.forEach((c, i) =>
      gsap.set(c, {
        x: SRC[i][2],
        y: SRC[i][3],
        rotation: R[i],
        scale: 1,
        opacity: 1,
      }),
    );
    [...roads, ...lines].forEach((p) => {
      const l = p.getTotalLength();
      gsap.set(p, {
        strokeDasharray: p.classList.contains("hroad") ? l : "12 12",
        strokeDashoffset: p.classList.contains("hroad") ? l : 0,
        opacity: 0,
      });
    });
    ["#hwA", "#hwB"].forEach((q) => {
      const p = $(q),
        l = p.getTotalLength();
      gsap.set(p, {
        strokeDasharray: l,
        strokeDashoffset: l,
      });
    });
    gsap.set("#hwC,#hsign,#hnode", {
      opacity: 0,
    });
    gsap.set("#hidea", {
      opacity: 0,
      scale: 0,
      svgOrigin: N.join(" "),
    });
    gsap.set("#hnode", {
      scale: 0.3,
      svgOrigin: N.join(" "),
    });
    gsap.set("#hsign", {
      y: -30,
    });
    const looks = $$(".hlook", g),
      dots = $$(".hdot", g);
    gsap.set("#hman", {
      x: N[0],
      y: N[1] + 52,
      opacity: 1,
      rotation: 0,
      scale: 1.32,
      svgOrigin: "0 0",
    });
    gsap.set("#hhead", {
      rotation: 0,
    });
    gsap.set(looks, {
      opacity: 0,
    });
    gsap.set(dots, {
      opacity: 0,
      scale: 0.3,
      transformOrigin: "50% 50%",
    });
    gsap.set("#hbulb", {
      x: N[0],
      y: N[1] - 212,
      scale: 0,
      opacity: 1,
      transformOrigin: "50% 50%",
    });
    gsap.set("#hrays", {
      opacity: 0,
      scale: 0.5,
      rotation: 0,
      transformOrigin: "50% 50%",
    });
    gsap.set("#hglow", {
      opacity: 0,
    });
    gsap.set("#heur", {
      opacity: 0,
      scale: 0.4,
      svgOrigin: "580 437",
    });
    tl.from(
      chips,
      {
        scale: 0,
        opacity: 0,
        y: "-=34",
        duration: 0.6,
        stagger: 0.36,
        ease: "back.out(2.2)",
      },
      0.3,
    );
    chips.forEach((c, i) =>
      tl.to(
        c,
        {
          x: "+=" + (i % 2 ? 10 : -10),
          y: "+=" + (i % 3 ? -8 : 8),
          duration: 1,
          ease: "sine.inOut",
          yoyo: true,
          repeat: 1,
        },
        0.95 + i * 0.36,
      ),
    );
    tl.from(
      "#hman",
      {
        y: "+=40",
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      },
      3.2,
    )
      .to(
        "#hhead",
        {
          rotation: -9,
          svgOrigin: "0 -52",
          duration: 0.5,
          ease: "sine.inOut",
        },
        3.7,
      )
      .to(
        dots,
        {
          opacity: 1,
          scale: 1,
          duration: 0.22,
          stagger: 0.2,
          ease: "back.out(3)",
        },
        3.8,
      );
    looks.forEach((l, i) =>
      tl.to(
        l,
        {
          opacity: 0.85,
          duration: 0.13,
          yoyo: true,
          repeat: 1,
        },
        3.9 + i * 0.2,
      ),
    );
    tl.to(
      "#hhead",
      {
        rotation: 7,
        duration: 0.7,
        ease: "sine.inOut",
      },
      4.5,
    )
      .to(
        dots,
        {
          opacity: 0,
          scale: 0.3,
          duration: 0.2,
        },
        5.3,
      )
      .to(
        "#hhead",
        {
          rotation: 0,
          duration: 0.25,
          ease: "back.out(3)",
        },
        5.4,
      )
      .to(
        "#hman",
        {
          y: "-=10",
          duration: 0.16,
          yoyo: true,
          repeat: 1,
          ease: "power2.out",
        },
        5.4,
      )
      .to(
        "#hbulb",
        {
          scale: 1.3,
          duration: 0.55,
          ease: "back.out(3.2)",
        },
        5.4,
      )
      .to(
        "#hglow",
        {
          opacity: 1,
          duration: 0.3,
        },
        5.5,
      )
      .to(
        "#hrays",
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: "back.out(2.5)",
        },
        5.55,
      )
      .to(
        "#hrays",
        {
          rotation: 36,
          duration: 1.5,
          ease: "none",
        },
        5.55,
      )
      .to(
        "#heur",
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: "back.out(2.6)",
        },
        5.75,
      )
      .to(
        "#heur",
        {
          opacity: 0,
          duration: 0.25,
        },
        6.9,
      )
      .to(
        "#hman",
        {
          opacity: 0,
          y: "+=18",
          duration: 0.4,
          ease: "power2.in",
        },
        6.9,
      )
      .to(
        "#hrays,#hglow",
        {
          opacity: 0,
          duration: 0.3,
        },
        7,
      )
      .to(
        "#hbulb",
        {
          y: N[1],
          scale: 0.55,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        },
        7,
      )
      .to(
        "#hidea",
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(2.5)",
        },
        7.35,
      )
      .set(
        roads,
        {
          opacity: 1,
        },
        7.9,
      )
      .to(
        roads,
        {
          strokeDashoffset: 0,
          duration: 1.1,
          stagger: 0.07,
          ease: "power2.inOut",
        },
        7.9,
      )
      .to(
        chips,
        {
          rotation: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "back.out(2)",
        },
        7.9,
      )
      .to(
        lines,
        {
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
        },
        8.8,
      )
      .to(
        "#hidea",
        {
          opacity: 0,
          scale: 1.3,
          duration: 0.4,
        },
        9,
      )
      .to(
        "#hnode",
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "back.out(1.8)",
        },
        9,
      )
      .to(
        "#hwA,#hwB",
        {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: "power2.inOut",
        },
        9.4,
      )
      .to(
        "#hwC",
        {
          opacity: 1,
          duration: 0.4,
        },
        10.5,
      )
      .to(
        "#hsign",
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "bounce.out",
        },
        10.4,
      )
      .add(() => {
        const run = (dot, path, d, delay) => {
          const p = $(path),
            L = p.getTotalLength(),
            o = {
              t: 0,
            },
            q0 = p.getPointAtLength(0);
          $(dot).setAttribute("cx", q0.x);
          $(dot).setAttribute("cy", q0.y);
          gsap.set(dot, {
            opacity: 1,
          });
          deck.loop(o, {
            t: 1,
            duration: d,
            delay,
            ease: "none",
            repeat: -1,
            onUpdate() {
              const q = p.getPointAtLength(o.t * L);
              $(dot).setAttribute("cx", q.x);
              $(dot).setAttribute("cy", q.y);
            },
          });
        };
        SRC.forEach((s, i) => run("#hd" + i, "#hp" + i, 2.6 + i * 0.25, i * 0.3));
        [0, 1, 2].forEach((i) => run("#hh" + i, "#hwB", 4.2, i * 1.4));
        deck.loop(lines, {
          strokeDashoffset: -48,
          duration: 1.4,
          ease: "none",
          repeat: -1,
        });
        deck.loop("#hwC", {
          strokeDashoffset: -96,
          duration: 1.6,
          ease: "none",
          repeat: -1,
        });
        gsap.set("#hring", {
          scale: 1,
          opacity: 0.8,
          svgOrigin: N.join(" "),
        });
        deck.loop("#hring", {
          scale: 1.5,
          opacity: 0,
          duration: 2,
          ease: "power1.out",
          repeat: -1,
        });
      }, 10.7);
  }
});
