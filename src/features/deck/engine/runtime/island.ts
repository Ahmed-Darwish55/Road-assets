// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * The apps notch (Dynamic-Island style): jelly split, glass bar, hover bell and icon registry.
 */
export default function island(deck: DeckContext) {
  const { $, $$, N, el, ic, stage, still } = deck;
  const { apps, chapters } = deck.data;
  deck.island = island;
  /* dock: a Dynamic Island at the top of the screen. Opening follows the iOS 26 glass menu:
   the control swells, a drop leaves it and falls to the centre of where the panel will be, then the drop spreads into the panel with a bounce. */
  const dock = $("#dock");
  deck.dock = dock;
  const islbg = $(".islbg", dock);
  const pill = $(".islpill", dock);
  deck.pill = pill;
  const DAPPS = apps.filter((a) => !a.hid);
  const panel = document.createElement("div");
  deck.panel = panel;
  panel.id = "islpanel";
  panel.innerHTML =
    '<i class="psh"></i><i class="pbg"></i><svg class="prim" aria-hidden="true"><defs><linearGradient id="primg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".09"/></linearGradient></defs><path class="swell" fill-rule="evenodd"/><path class="rim"/></svg><div class="islapps"></div>';
  dock.after(panel);
  const pbg = $(".pbg", panel);
  const prim = $(".prim .rim", panel);
  const pfill = $(".prim .swell", panel);
  const islapps = $(".islapps", panel);
  dock.querySelector(".islapps")?.remove();
  const GLYPH =
    '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7.5" height="7.5" rx="2.4"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.4"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.4"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.4"/></svg>';
  deck.GLYPH = GLYPH;
  const ISL = {
    idle: {
      width: 132,
      height: 38,
    },
    live: {
      width: 196,
      height: 38,
    },
  };
  const DROP = 26;
  const PAN = {
    w: 28 + DAPPS.length * 58 + (DAPPS.length - 1) * 12,
    h: 64,
  };
  deck.PAN = PAN;
  const FALL = -(118 - 31);
  const BG = {
    black: "rgba(0,0,0,1)",
    glass: "rgba(58,58,62,.6)",
    hot: "rgba(0,0,0,1)",
  };
  pill.innerHTML = GLYPH + "<i></i>";
  gsap.set(dock, {
    xPercent: -50,
    ...ISL.idle,
  });
  gsap.set(panel, {
    xPercent: -50,
    yPercent: -50,
    ...ISL.idle,
    borderRadius: ISL.idle.height / 2,
    y: FALL,
    opacity: 0,
  });
  DAPPS.forEach((a) => {
    const b = document.createElement("button");
    b.className = "app";
    b.dataset.id = a.id;
    b.setAttribute("aria-label", a.n);
    b.innerHTML = `<i class="aico">${ic(a.i, "currentColor", 1.7)}</i><span>${a.n}</span>`;
    b.addEventListener("click", () => (deck.live === a.id ? island(false) : deck.openApp(a.id)), false);
    islapps.appendChild(b);
  });
  const dbtns = $$(".app", panel);
  deck.dbtns = dbtns;
  deck.islOpen = false;
  deck.islT = 0;
  deck.islTl = null;
  const inIsland = (t) => dock.contains(t) || panel.contains(t);
  /* the liquid layer: two black shapes under a blur-and-threshold filter, so they join like jelly when close */
  const GD = 30;
  const GY = 72;
  const goo = document.createElement("div");
  goo.id = "islgoo";
  goo.innerHTML =
    '<svg width="0" height="0" style="position:absolute"><filter id="gooF" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceGraphic" stdDeviation="12"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 30 -14"/></filter></svg><i class="gn"></i><i class="gd"></i>';
  stage.appendChild(goo);
  const gnotch = goo.querySelector(".gn");
  const gdrop = goo.querySelector(".gd");
  const neck = gdrop;
  gsap.set([gnotch, gdrop], {
    xPercent: -50,
  });
  gsap.set(gdrop, {
    yPercent: -50,
  });
  gsap.set(gnotch, {
    transformOrigin: "50% 0%",
  });
  gsap.set(goo, {
    opacity: 0,
  });
  function island(open, flash) {
    clearTimeout(deck.islT);
    deck.islReady = deck.islIn = false;
    gsap.killTweensOf(bul);
    bul.a = 0;
    const was = deck.islOpen;
    deck.islOpen = open;
    panel.classList.toggle("open", open);
    pill.setAttribute("aria-expanded", open);
    const rest = deck.live ? ISL.live : ISL.idle;
    if (still) {
      gsap.set(dock, {
        ...rest,
        opacity: 1,
      });
      gsap.set(pbg, {
        backgroundColor: BG.glass,
      });
      gsap.set(
        panel,
        open
          ? {
              width: PAN.w,
              height: PAN.h,
              borderRadius: PAN.h / 2,
              y: 0,
              opacity: 1,
            }
          : {
              opacity: 0,
            },
      );
      gsap.set(dbtns, {
        opacity: open ? 1 : 0,
      });
      outline();
      deck.islReady = open;
      return;
    }
    if (deck.islTl) deck.islTl.kill();
    gsap.killTweensOf([dock, islbg, panel, pbg, gdrop, gnotch, goo]);
    gsap.killTweensOf(dbtns);
    if (open) {
      /* v82 · jelly: the drop is pulled out of the notch as one liquid body, the bridge between them thins and snaps, then the drop falls and spreads */
      const w0 = +gsap.getProperty(dock, "width"),
        prim = panel.querySelector(".prim");
      gsap.set(dock, {
        opacity: 1,
        transformOrigin: "50% 0%",
      });
      gsap.set(pill, {
        opacity: 1,
      });
      gsap.set(goo, {
        opacity: 1,
      });
      gsap.set(gnotch, {
        width: w0,
        scaleY: 1,
        scaleX: 1,
      });
      gsap.set(gdrop, {
        opacity: 1,
        y: 0,
        width: w0 * 0.66,
        height: GD,
        scaleX: 1,
        scaleY: 1,
      });
      gsap.set(panel, {
        opacity: 0,
        width: w0 * 0.66,
        height: GD,
        borderRadius: GD / 2,
        y: FALL + GY,
        scaleX: 1,
        scaleY: 1,
      });
      gsap.set(pbg, {
        backgroundColor: BG.glass,
      });
      gsap.set(dbtns, {
        opacity: 0,
      });
      gsap.set(prim, {
        opacity: 0,
      });
      /* v123 · one unbroken motion: the drop accelerates out of the notch straight to where the bar sits, and the bar starts spreading in the same frame it arrives — nothing waits */
      const T = 0.34;
      gsap.set(panel, {
        y: 0,
      });
      deck.islTl = gsap
        .timeline()
        .to(
          [dock, gnotch],
          {
            scaleY: 1.16,
            scaleX: 1.03,
            duration: 0.16,
            ease: "power2.out",
          },
          0,
        )
        .to(
          gdrop,
          {
            y: -FALL,
            duration: T,
            ease: "power2.in",
          },
          0,
        )
        .to(
          gdrop,
          {
            scaleX: 0.84,
            scaleY: 1.3,
            duration: T,
            ease: "power1.in",
          },
          0,
        )
        /* the bridge snaps while the drop is still falling */ .to(
          [dock, gnotch],
          {
            scaleY: 1,
            scaleX: 1,
            duration: 0.6,
            ease: "elastic.out(1.2,.3)",
          },
          0.2,
        )
        .set(
          gdrop,
          {
            opacity: 0,
          },
          T,
        )
        .set(
          panel,
          {
            opacity: 1,
            scaleX: 0.84,
            scaleY: 1.3,
          },
          T,
        )
        .set(
          prim,
          {
            opacity: 1,
          },
          T,
        )
        .to(
          panel,
          {
            scaleX: 1,
            scaleY: 1,
            duration: 0.55,
            ease: "elastic.out(1,.5)",
          },
          T,
        )
        .to(
          panel,
          {
            width: PAN.w,
            duration: 0.7,
            ease: "elastic.out(1,.55)",
          },
          T,
        )
        .to(
          panel,
          {
            height: PAN.h,
            borderRadius: PAN.h / 2,
            duration: 0.6,
            ease: "elastic.out(1,.6)",
          },
          T,
        )
        .set(
          goo,
          {
            opacity: 0,
          },
          T + 0.2,
        )
        .fromTo(
          dbtns,
          {
            opacity: 0,
            filter: "blur(10px)",
            scale: 0.3,
          },
          {
            opacity: 1,
            filter: "blur(0px)",
            scale: 1,
            duration: 0.45,
            stagger: {
              each: 0.03,
              from: "center",
            },
            ease: "back.out(2.2)",
          },
          T + 0.08,
        )
        .add(() => {
          deck.islReady = true;
        }, T + 0.45);
    } else {
      const tl = (deck.islTl = gsap.timeline());
      gsap.set(dock, {
        opacity: 1,
        transformOrigin: "50% 0%",
      });
      gsap.set(pill, {
        opacity: 1,
      });
      tl.to(
        dock,
        {
          ...rest,
          duration: 0.55,
          ease: "elastic.out(1,.6)",
        },
        0,
      );
      if (was) {
        /* backwards: the panel gathers into a drop, rises, touches the notch and is drawn back into it */
        gsap.set(goo, {
          opacity: 1,
        });
        gsap.set(gnotch, {
          width: rest.width,
          scaleX: 1,
          scaleY: 1,
        });
        gsap.set(gdrop, {
          opacity: 0,
          y: GY,
          width: rest.width * 0.66,
          height: GD,
          scaleX: 0.9,
          scaleY: 1.2,
        });
        tl.to(
          dbtns,
          {
            opacity: 0,
            filter: "blur(8px)",
            scale: 0.4,
            duration: 0.14,
            ease: "power2.in",
          },
          0,
        )
          .to(
            panel,
            {
              width: rest.width * 0.66,
              height: GD,
              borderRadius: GD / 2,
              duration: 0.26,
              ease: "power3.in",
            },
            0.04,
          )
          .to(
            panel,
            {
              y: FALL + GY,
              duration: 0.18,
              ease: "power2.out",
            },
            0.3,
          )
          .to(
            panel,
            {
              scaleX: 0.9,
              scaleY: 1.2,
              duration: 0.18,
              ease: "power1.out",
            },
            0.3,
          )
          .set(
            panel,
            {
              opacity: 0,
              scaleX: 1,
              scaleY: 1,
            },
            0.48,
          )
          .set(
            gdrop,
            {
              opacity: 1,
            },
            0.48,
          )
          .to(
            gdrop,
            {
              y: 0,
              duration: 0.34,
              ease: "power2.in",
            },
            0.48,
          )
          .to(
            gdrop,
            {
              scaleX: 1,
              scaleY: 1,
              duration: 0.3,
            },
            0.5,
          )
          .to(
            [dock, gnotch],
            {
              scaleY: 1.14,
              duration: 0.16,
              ease: "power1.out",
            },
            0.56,
          )
          .set(
            goo,
            {
              opacity: 0,
            },
            0.84,
          );
      } else {
        gsap.set(panel, {
          opacity: 0,
        });
        gsap.set(goo, {
          opacity: 0,
        });
      }
      /* the notch takes it in with a wobble and lights up for a moment */
      if (was || flash) {
        const t = was ? 0.8 : 0;
        tl.fromTo(
          dock,
          {
            scaleX: 1.1,
            scaleY: 1.26,
          },
          {
            scaleX: 1,
            scaleY: 1,
            duration: 0.7,
            ease: "elastic.out(1.1,.36)",
          },
          t,
        ).fromTo(
          islbg,
          {
            backgroundColor: BG.hot,
          },
          {
            backgroundColor: BG.black,
            duration: 0.4,
          },
          t,
        );
      }
    }
  }
  pill.addEventListener("click", () => island(!deck.islOpen), false);
  /* the panel closes once the pointer has been on it and left; the notch is under the pointer when it opens, so leaving the notch does not count */
  deck.islReady = false;
  deck.islIn = false;
  panel.addEventListener(
    "mouseleave",
    (e) => {
      if (deck.islOpen && deck.islIn && !inIsland(e.relatedTarget)) deck.islT = deck.setTimeout(() => island(false), 450);
    },
    false,
  );
  panel.addEventListener(
    "mouseenter",
    () => {
      clearTimeout(deck.islT);
      if (deck.islReady) deck.islIn = true;
    },
    false,
  );
  panel.addEventListener(
    "mousemove",
    () => {
      if (deck.islReady) deck.islIn = true;
    },
    false,
  );
  deck.listen(
    window,
    "pointerdown",
    (e) => {
      if (deck.islOpen && !inIsland(e.target)) island(false);
    },
    false,
  );
  /* the panel's outline: a capsule that swells above and below wherever the pointer is, and springs back when it leaves.
   The outline is drawn every frame from the panel's current size, so it also follows the drop as it spreads. */
  deck.bulLock = false;
  const PADY = 16;
  const bul = {
    a: 0,
    x: PAN.w / 2,
    tx: PAN.w / 2,
  };
  deck.bul = bul;
  deck.outKey = "";
  function outline() {
    if (+gsap.getProperty(panel, "opacity") === 0) return;
    const w = +gsap.getProperty(panel, "width"),
      h = +gsap.getProperty(panel, "height"),
      r = Math.min(w, h) / 2,
      a = bul.a;
    bul.x += (bul.tx - bul.x) * 0.22;
    const key = w.toFixed(1) + "|" + h.toFixed(1) + "|" + a.toFixed(2) + "|" + bul.x.toFixed(1);
    if (key === deck.outKey) return;
    deck.outKey = key;
    /* v108 · one shape only: the capsule itself. Its top never moves; under the pointer the bottom edge is pulled down in a smooth bell, as if the glass stretched */
    const win = (x) => {
        const t = Math.max(0, Math.min(1, (x - r * 0.55) / (r * 1.1))),
          u = Math.max(0, Math.min(1, (w - r * 0.55 - x) / (r * 1.1)));
        return t * t * (3 - 2 * t) * u * u * (3 - 2 * u);
      },
      g = (x) => a * 1.5 * Math.exp(-((x - bul.x) ** 2) / (2 * 23 * 23)) * win(x);
    let bot = "";
    if (Math.abs(a) > 0.05 && w > 2 * r + 12)
      for (let x = w - r * 0.5; x >= r * 0.5; x -= 5) {
        const y0 =
          x > w - r
            ? PADY + h / 2 + Math.sqrt(Math.max(0, r * r - (x - (w - r)) ** 2))
            : x < r
              ? PADY + h / 2 + Math.sqrt(Math.max(0, r * r - (r - x) ** 2))
              : PADY + h;
        bot += `L${x.toFixed(1)} ${(y0 + g(x)).toFixed(2)}`;
      }
    const xr = w - r * 0.5,
      xl = r * 0.5,
      yr = PADY + h / 2 + Math.sqrt(r * r - (r * 0.5) ** 2);
    const d = bot
      ? `M${r} ${PADY}L${w - r} ${PADY}A${r} ${r} 0 0 1 ${xr.toFixed(1)} ${yr.toFixed(2)}${bot}L${xl.toFixed(1)} ${yr.toFixed(2)}A${r} ${r} 0 0 1 ${r} ${PADY}Z`
      : `M${r} ${PADY}L${w - r} ${PADY}A${r} ${r} 0 0 1 ${w - r} ${PADY + h}L${r} ${PADY + h}A${r} ${r} 0 0 1 ${r} ${PADY}Z`;
    const cap = `M${r} ${PADY}L${w - r} ${PADY}A${r} ${r} 0 0 1 ${w - r} ${PADY + h}L${r} ${PADY + h}A${r} ${r} 0 0 1 ${r} ${PADY}Z`;
    /* v110 · the glass itself takes the shape (an SVG mask on the one glass layer), so there is no second piece under it */
    pfill.setAttribute("d", "");
    prim.setAttribute("d", d);
    const H = h + 24,
      md = d.replace(/([ML]|A[\d.]+ [\d.]+ 0 0 1 )([\d.]+) ([\d.]+)/g, (m, c, x, y) => `${c}${x} ${(+y - PADY).toFixed(2)}`),
      u = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w.toFixed(1)}' height='${H.toFixed(1)}' viewBox='0 0 ${w.toFixed(1)} ${H.toFixed(1)}'><path d='${md}'/></svg>`)}")`;
    pbg.style.webkitMaskImage = u;
    pbg.style.maskImage = u;
  }
  gsap.ticker.add(outline);
  /* hover, as on the map tools of the admin panel: the capsule swells at the pointer and follows it, the icon under it rises and grows
   with its neighbours following, and everything springs back when the pointer leaves */
  let waveRaf = 0;
  let waveX = null;
  const wave = () => {
    waveRaf = 0;
    const k = stage.getBoundingClientRect().width / 1600;
    dbtns.forEach((b) => {
      const r = b.getBoundingClientRect(),
        d = waveX == null ? 1e9 : Math.abs(waveX - (r.left + r.width / 2)) / k,
        m = Math.max(0, 1 - d / 150),
        e = m * m * (3 - 2 * m);
      b.style.scale = (1 + 0.14 * e).toFixed(3);
      b.style.translate = "0 " + (-3 * e).toFixed(1) + "px";
    });
  };
  if (!still) {
    let swollen = false;
    panel.addEventListener(
      "mousemove",
      (e) => {
        if (!deck.islReady || deck.bulLock) return;
        const r = panel.getBoundingClientRect();
        bul.tx = ((e.clientX - r.left) / r.width) * PAN.w;
        if (!swollen) {
          swollen = true;
          bul.x = bul.tx;
          gsap.to(bul, {
            a: 8,
            duration: 0.45,
            ease: "back.out(2)",
            overwrite: true,
          });
        }
        waveX = e.clientX;
        if (!waveRaf) waveRaf = deck.requestAnimationFrame(wave);
      },
      false,
    );
    panel.addEventListener(
      "mouseleave",
      () => {
        if (swollen) {
          swollen = false;
          if (!deck.bulLock)
            gsap.to(bul, {
              a: 0,
              duration: 0.9,
              ease: "elastic.out(1,.32)",
              overwrite: true,
            });
        }
        waveX = null;
        if (!waveRaf) waveRaf = deck.requestAnimationFrame(wave);
      },
      false,
    );
  } else outline();
  /* first load: the pill pops in, opens once to show what it holds, then rests */
  if (!still) {
    gsap.fromTo(
      dock,
      {
        scale: 0.2,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        delay: 0.5,
        ease: "elastic.out(1,.55)",
      },
    );
    deck.setTimeout(() => {
      if (!deck.live && !deck.islOpen) {
        island(true);
        deck.islT = deck.setTimeout(() => {
          if (!dock.matches(":hover") && !panel.matches(":hover")) island(false);
        }, 3200);
      }
    }, 7200);
  }
  /* road */
  const posts = $("#posts");
  const first = chapters.map((_, c) => deck.S.findIndex((s) => s.ch === c));
  deck.first = first;
  const SEG = () => (deck.stageW - 200) / 8;
  const PX = (c) => deck.stageW - 100 - c * SEG();
  const X = (i) => {
    const c = deck.S[i].ch,
      len = (c < 7 ? first[c + 1] : N) - first[c];
    return PX(c) - ((i - first[c]) / len) * SEG();
  };
  deck.X = X;
  chapters.forEach((n, c) => {
    const g = el(
      "g",
      {
        class: "post",
        transform: `translate(${X(first[c])} 0)`,
        tabindex: 0,
        role: "button",
        "aria-label": n,
      },
      posts,
    );
    el(
      "path",
      {
        d: "M0 44V22",
        stroke: "#76777A",
        "stroke-width": 3,
      },
      g,
    );
    el(
      "rect",
      {
        x: -24,
        y: 0,
        width: 48,
        height: 22,
        rx: 5,
      },
      g,
    );
    const k = el(
      "text",
      {
        class: "k",
        "text-anchor": "middle",
        y: 16,
      },
      g,
    );
    k.textContent = "0" + (c + 1);
    const t = el(
      "text",
      {
        "text-anchor": "middle",
        y: 72,
      },
      g,
    );
    t.textContent = n;
    g.addEventListener("click", () => deck.go(first[c]));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter") deck.go(first[c]);
    });
  });
  deck.S.forEach((s, i) => {
    if (!first.includes(i))
      el(
        "circle",
        {
          cx: X(i),
          cy: 46,
          r: 3.5,
          fill: "#76777A",
          class: "tick",
          "data-i": i,
        },
        posts,
      );
  });
  gsap.set("#car", {
    x: X(0) + 40,
    y: 96,
  });
  /* the stations spread over whatever width the tablet has, and move when it changes */
  $("#road svg").setAttribute("viewBox", "0 0 " + deck.stageW + " 118");
  deck.onFit = () => {
    $("#road svg").setAttribute("viewBox", "0 0 " + deck.stageW + " 118");
    $$(".post", posts).forEach((g, c) => g.setAttribute("transform", `translate(${X(first[c])} 0)`));
    $$(".tick", posts).forEach((t) => t.setAttribute("cx", X(+t.dataset.i)));
    gsap.set("#car", {
      x: X(deck.cur) + 40,
    });
  };
}
