// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * Opening a live system or a data-model tree inside the tablet.
 */
export default function apps(deck: DeckContext) {
  const { $, $$, EMBED, GLYPH, N, PAN, SBAR, TREES, bul, dbtns, dock, go, holder, ic, island, panel, pill, stage, still, world } = deck;
  const { apps } = deck.data;
  deck.openApp = openApp;
  deck.closeApp = closeApp;
  deck.live = null;
  const appEl = $("#app");
  const frames = $("#frames");
  function rectOf(b) {
    const s = stage.getBoundingClientRect(),
      r = b.getBoundingClientRect(),
      k = 1600 / s.width;
    return {
      t: (r.top - s.top) * k,
      l: (r.left - s.left) * k,
      r: (s.right - r.right) * k,
      b: (s.bottom - r.bottom) * k,
    };
  }
  const amode = {};
  function showApp(a) {
    const live_ = a.u && (amode[a.id] || "u") === "u",
      key = a.id + (a.tree ? ":" + deck.theme : live_ ? ":u" : ":m");
    let f = $(`iframe[data-key="${key}"]`, frames);
    if (!f) {
      f = document.createElement("iframe");
      f.dataset.key = key;
      f.dataset.id = a.id;
      f.title = a.n;
      if (a.tree) {
        f.srcdoc = TREES[a.tree].replace(
          "<head>",
          "<head><style>" + SBAR + '</style><script>window.__mode="' + deck.theme + '";window.__lang="ar"<\/script>',
        );
      } else if (live_) {
        f.allow = "autoplay; fullscreen";
        f.referrerPolicy = "no-referrer-when-downgrade";
        f.src = a.u;
      } else if (EMBED && a.m) f.src = `apps/${a.id}/mockup/index.html`;
      else f.srcdoc = holder(a);
      const hook = (w) => {
        try {
          if (!w.__esc) {
            w.__esc = 1;
            w.addEventListener("keydown", (e) => {
              if (e.key === "Escape") closeApp();
            });
          }
          [...w.frames].forEach(hook);
        } catch (e) {}
      };
      f.addEventListener("load", () => [0, 2000, 6000].forEach((t) => deck.setTimeout(() => hook(f.contentWindow), t)));
      frames.appendChild(f);
    }
    $$("iframe", frames).forEach((x) => x.classList.toggle("on", x === f));
    $("#appname").textContent = a.n;
    $("#appmode").textContent = a.tree ? "شجرة تفاعلية" : live_ ? "النظام الفعلي" : "نموذج أولي — بيانات توضيحية";
    const sw = $("#appsw"),
      nw = $("#appnew");
    sw.style.display = "none";
    sw.textContent = live_ ? "عرض النموذج التجريبي" : "عرض النظام الفعلي";
    nw.style.display = live_ ? "" : "none";
    return f;
  }
  let liveBtn = null;
  const scr = $(".scr", appEl);
  function pillFor(a) {
    pill.innerHTML = (a && a.i ? ic(a.i, "currentColor", 1.7) : GLYPH) + (a ? "<u><b></b><b></b><b></b><b></b></u>" : "<i></i>");
    pill.classList.toggle("on", !!a);
    dbtns.forEach((b) => {
      const on = !!a && b.dataset.id === a.id;
      b.classList.toggle("live", on);
      on ? b.setAttribute("aria-pressed", "true") : b.removeAttribute("aria-pressed");
    });
  }
  /* an app opens the same way: a drop leaves its icon, falls to the centre of the screen and spreads into the app with a bounce */
  const DROP_X = 44 / 1600;
  const DROP_Y = 44 / 900;
  const appS = {
    p: 0,
  };
  /* outline: p=0 a round drop (the box is squeezed to a circle by its scale), p=1 the screen's corners */
  const appR = (p) => `${(800 * (1 - p) + 34 * p).toFixed(1)}px / ${(450 * (1 - p) + 34 * p).toFixed(1)}px`;
  const centreOf = (btn) => {
    const s = stage.getBoundingClientRect(),
      k = 1600 / s.width,
      r = (btn.classList.contains("app") && !deck.islOpen ? dock : btn).getBoundingClientRect();
    return {
      x: (r.left + r.width / 2 - s.left) * k - 800,
      y: (r.top + r.height / 2 - s.top) * k - 450,
    };
  };
  /* v75 · the app's own icon leaves the bar, falls to the middle of the screen, lands, and grows into the app as clear glass; closing runs it backwards and puts the icon back in the bar */
  const ag = document.createElement("div");
  ag.id = "appgoo";
  ag.innerHTML = "<i></i><i></i>";
  stage.appendChild(ag);
  const agA = ag.firstChild;
  const agB = ag.lastChild;
  const drop = document.createElement("div");
  drop.id = "appdrop";
  drop.innerHTML = "<i></i>";
  stage.appendChild(drop);
  const dglyph = drop.firstChild;
  let appBusy = false;
  const hotOf = (btn) => $(".aico", btn);
  function openApp(id, origin) {
    if (deck.busy || deck.modal || appBusy) return;
    const a = apps.find((x) => x.id === id);
    if (deck.live) {
      if (deck.live === id) return;
      deck.live = id;
      showApp(a);
      pillFor(a);
      island(false);
      if (!still) {
        gsap.fromTo(
          scr,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
          },
        );
        gsap.fromTo(
          appEl,
          {
            scale: 0.97,
          },
          {
            scale: 1,
            duration: 0.6,
            ease: "elastic.out(1,.55)",
            overwrite: true,
          },
        );
      }
      return;
    }
    const btn = origin || $(`.app[data-id="${id}"]`);
    deck.live = id;
    liveBtn = btn;
    showApp(a);
    appEl.style.display = "block";
    appEl.style.borderRadius = "";
    gsap.set(scr, {
      "--sheen": 0,
      opacity: 1,
    });
    if (still) {
      gsap.set(appEl, {
        x: 0,
        y: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        opacity: 1,
      });
      world.style.visibility = "hidden";
      pillFor(a);
      island(false);
    } else {
      const inBar = btn.classList.contains("app") && deck.islOpen,
        hot = inBar ? hotOf(btn) : null,
        c = centreOf(hot || btn);
      appBusy = true;
      gsap.killTweensOf([appEl, drop, dglyph, scr, world]);
      gsap.set(appEl, {
        opacity: 0,
        x: 0,
        y: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
      });
      dglyph.innerHTML = a.i ? ic(a.i, "currentColor", 1.7) : "";
      gsap.set(drop, {
        display: "grid",
        opacity: 1,
        xPercent: -50,
        yPercent: -50,
        x: c.x,
        y: c.y,
        width: 50,
        height: 50,
        borderRadius: 25,
        scaleX: 1,
        scaleY: 1,
      });
      gsap.set(dglyph, {
        opacity: 1,
        scale: 1,
      });
      if (hot)
        gsap.set(hot, {
          opacity: 0,
        });
      /* v108 · from the bar the icon first pulls away like jelly: a liquid neck joins it to the bar, thins and snaps */
      /* v111 · as on the map tools: the bar's own edge swells under the icon, the icon leaves through it as a glass disc, the edge pinches in behind it and springs back */
      let T0 = 0;
      if (inBar) {
        T0 = 0.46;
        const pr = panel.getBoundingClientRect(),
          hr = hot.getBoundingClientRect(),
          kk = PAN.w / pr.width,
          edge = PAN.h / 2;
        gsap.killTweensOf(bul);
        deck.bulLock = true;
        bul.tx = bul.x = (hr.left + hr.width / 2 - pr.left) * kk;
        deck.outKey = "";
        panel.classList.add("busy");
        gsap
          .timeline({
            onComplete: () => {
              deck.bulLock = false;
              panel.classList.remove("busy");
            },
          })
          .to(
            bul,
            {
              a: 13,
              duration: 0.18,
              ease: "power2.out",
            },
            0,
          )
          .to(
            bul,
            {
              a: -6,
              duration: 0.16,
              ease: "power2.in",
            },
            0.2,
          )
          .to(
            bul,
            {
              a: 0,
              duration: 0.6,
              ease: "elastic.out(1.2,.35)",
            },
            0.36,
          );
        gsap.to(drop, {
          y: c.y + edge + 4,
          duration: 0.2,
          ease: "power2.in",
        });
        gsap.to(drop, {
          y: c.y + edge + 40,
          scaleX: 0.92,
          scaleY: 1.1,
          duration: 0.16,
          ease: "power1.out",
          delay: 0.2,
        });
        gsap.to(drop, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.1,
          delay: 0.36,
        });
      }
      /* v78 · one unbroken spring, as on the iPhone: the icon travels and grows at the same time, no stop on the way */
      const SP = "elastic.out(1,.78)";
      gsap
        .timeline({
          delay: T0,
          onComplete: () => {
            appBusy = false;
            gsap.set(drop, {
              display: "none",
            });
            if (hot)
              gsap.set(hot, {
                opacity: 1,
              });
          },
        })
        /* v79 · it comes down to the middle of the page first, and opens from there, without stopping */ .to(
          drop,
          {
            x: 0,
            y: 0,
            duration: 0.34,
            ease: "power2.out",
          },
          0,
        )
        .to(
          drop,
          {
            width: 86,
            height: 86,
            borderRadius: 43,
            duration: 0.2,
            ease: "power1.in",
          },
          0,
        )
        .to(
          drop,
          {
            width: 1600,
            height: 900,
            duration: 0.95,
            ease: SP,
          },
          0.2,
        )
        .to(
          drop,
          {
            borderRadius: 34,
            duration: 0.3,
            ease: "power2.out",
          },
          0.2,
        )
        .to(
          dglyph,
          {
            scale: 1.6,
            duration: 0.2,
            ease: "power1.in",
          },
          0,
        )
        .to(
          dglyph,
          {
            scale: 6,
            opacity: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          0.2,
        )
        .to(
          world,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power1.out",
          },
          0.2,
        )
        .fromTo(
          appEl,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.24,
            ease: "power1.out",
          },
          0.36,
        )
        .fromTo(
          appEl,
          {
            scale: 0.9,
          },
          {
            scale: 1,
            duration: 0.8,
            ease: SP,
          },
          0.34,
        )
        .to(
          drop,
          {
            opacity: 0,
            duration: 0.25,
          },
          0.65,
        )
        .add(() => {
          pillFor(a);
          island(false);
        }, 0.12);
    }
    $("#close").focus();
  }
  function closeApp() {
    if (!deck.live || appBusy) return;
    const btn = liveBtn,
      a = apps.find((x) => x.id === deck.live);
    if (still) {
      world.style.visibility = "";
      appEl.style.display = "none";
      deck.live = null;
      pillFor(null);
      island(false, true);
      return;
    }
    const bar = btn.classList.contains("app"),
      hot = bar ? hotOf(btn) : null;
    appBusy = true;
    deck.live = null;
    gsap.killTweensOf([appEl, drop, dglyph, scr, world]);
    dglyph.innerHTML = a.i ? ic(a.i, "currentColor", 1.7) : "";
    gsap.set(drop, {
      display: "grid",
      opacity: 0,
      xPercent: -50,
      yPercent: -50,
      x: 0,
      y: 0,
      width: 1600,
      height: 900,
      borderRadius: 34,
      scaleX: 1,
      scaleY: 1,
    });
    gsap.set(dglyph, {
      opacity: 0,
      scale: 5,
    });
    if (hot)
      gsap.set(hot, {
        opacity: 0,
      });
    const done = () => {
      appBusy = false;
      gsap.set(drop, {
        display: "none",
      });
      if (hot) {
        gsap.set(hot, {
          opacity: 1,
          scale: 1,
        });
      }
      if (bar) {
        clearTimeout(deck.islT);
        deck.islT = deck.setTimeout(() => {
          if (deck.islOpen && !deck.islIn && !deck.live) island(false, true);
        }, 1300);
      } else if (btn.isConnected) btn.focus();
    };
    /* v78 · straight back to its place in the bar in one spring, landing with a bounce */
    pillFor(null);
    let c;
    if (bar) {
      /* the bar is already down and open before the icon starts back to it */ island(true);
      deck.islTl.progress(1, true);
      deck.islReady = true;
      c = centreOf(hot);
      gsap.set(hot, {
        opacity: 0,
      });
      gsap.fromTo(
        panel,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 0.3,
          ease: "power1.out",
        },
      );
    } else c = centreOf(btn);
    gsap
      .timeline({
        onComplete: done,
      })
      .to(
        drop,
        {
          opacity: 1,
          duration: 0.08,
        },
        0,
      )
      .to(
        appEl,
        {
          opacity: 0,
          scale: 0.92,
          duration: 0.16,
          ease: "power1.out",
        },
        0,
      )
      .add(() => {
        appEl.style.display = "none";
        gsap.set(appEl, {
          scale: 1,
        });
      }, 0.17)
      .to(
        world,
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          ease: "power1.out",
        },
        0.05,
      )
      .to(
        drop,
        {
          x: c.x,
          y: c.y,
          width: 50,
          height: 50,
          duration: 1,
          ease: "elastic.out(1,.62)",
        },
        0.04,
      )
      .to(
        drop,
        {
          borderRadius: 25,
          duration: 0.3,
          ease: "power2.out",
        },
        0.04,
      )
      .to(
        dglyph,
        {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        },
        0.12,
      );
  }
  $("#close").addEventListener("click", closeApp);
  $("#appsw").addEventListener("click", () => {
    if (!deck.live) return;
    const a = apps.find((x) => x.id === deck.live);
    amode[a.id] = (amode[a.id] || "u") === "u" ? "m" : "u";
    showApp(a);
  });
  $("#appnew").addEventListener("click", () => {
    const a = apps.find((x) => x.id === deck.live);
    if (a && a.u) window.open(a.u, "_blank", "noopener");
  });
  /* v97 · the slide counter: press it and a second pill splits off it like a drop — pick a slide by number, and set the seconds each slide stays (0 = by hand) */
  {
    const cnt = $("#cnt"),
      ring = $("#cringv"),
      P = document.createElement("div");
    P.id = "cntp";
    P.innerHTML = `<div class="cpr"><span>الشريحة</span><div class="cps"><button data-a="s-" aria-label="أقل">−</button><b id="cpS">01</b><button data-a="s+" aria-label="أكثر">+</button></div><button class="cpgo" data-a="go">انتقال</button></div><i></i><div class="cpr"><span>ثوانٍ لكل شريحة</span><div class="cps"><button data-a="t-" aria-label="أقل">−</button><b id="cpT">يدوي</b><button data-a="t+" aria-label="أكثر">+</button></div></div>`;
    stage.appendChild(P);
    const G = document.createElement("div");
    G.id = "cntgoo";
    G.innerHTML = '<i class="a"></i><i class="b"></i>';
    stage.appendChild(G);
    const ga = G.firstChild,
      gb = G.lastChild;
    let open = false,
      pick = 0,
      secs = 0,
      tw = null,
      tl = null;
    const PW = 330,
      PH = 132,
      DY = 100,
      f2 = (n) => String(n).padStart(2, "0");
    const flip = (el, v) => {
      if (el.textContent === v) return;
      if (still) {
        el.textContent = v;
        return;
      }
      gsap
        .timeline()
        .to(el, {
          rotationX: 90,
          duration: 0.1,
          ease: "power2.in",
          transformPerspective: 300,
        })
        .add(() => (el.textContent = v))
        .fromTo(
          el,
          {
            rotationX: -90,
          },
          {
            rotationX: 0,
            duration: 0.3,
            ease: "back.out(2.4)",
          },
        );
    };
    const show = () => {
      flip($("#cpS"), f2(pick + 1));
      flip($("#cpT"), secs ? String(secs) : "يدوي");
    };
    const box = () => {
      const s = stage.getBoundingClientRect(),
        k = 1600 / s.width,
        r = cnt.getBoundingClientRect();
      return {
        x: (r.left + r.width / 2 - s.left) * k,
        y: (r.top + r.height / 2 - s.top) * k,
        w: r.width * k,
        h: r.height * k,
      };
    };
    /* auto-advance */
    const arm = () => {
      if (tw) tw.kill();
      gsap.set(ring, {
        strokeDashoffset: 1,
      });
      cnt.classList.toggle("auto", secs > 0);
      if (!secs) return;
      tw = gsap.to(ring, {
        strokeDashoffset: 0,
        duration: secs,
        ease: "none",
        onComplete: () => {
          if (deck.live || deck.modal || open) {
            arm();
            return;
          }
          if (deck.cur < N - 1) go(deck.cur + 1);
          else {
            secs = 0;
            show();
            arm();
          }
        },
      });
    };
    window.__cnt = (i) => {
      pick = i;
      if (open) show();
      arm();
    };
    const toggle = (o) => {
      if (o === open) return;
      open = o;
      cnt.setAttribute("aria-expanded", o);
      if (tl) tl.kill();
      const b = box();
      gsap.set([ga, gb], {
        xPercent: -50,
        yPercent: -50,
      });
      gsap.set(ga, {
        x: b.x,
        y: b.y,
        width: b.w,
        height: b.h,
        borderRadius: b.h / 2,
        scaleY: 1,
      });
      if (still) {
        gsap.set(P, {
          display: o ? "block" : "none",
          opacity: 1,
          x: b.x,
          y: b.y + DY,
          xPercent: -50,
          yPercent: -50,
          width: PW,
          height: PH,
          borderRadius: 26,
          scaleX: 1,
          scaleY: 1,
        });
        gsap.set(P.children, {
          opacity: 1,
        });
        return;
      }
      if (o) {
        pick = deck.cur;
        show();
        gsap.set(G, {
          opacity: 1,
        });
        gsap.set(gb, {
          opacity: 1,
          x: b.x,
          y: b.y,
          width: b.w * 0.7,
          height: b.h * 0.8,
          borderRadius: b.h / 2,
          scaleX: 1,
          scaleY: 1,
        });
        gsap.set(P, {
          display: "block",
          opacity: 0,
          xPercent: -50,
          yPercent: -50,
          x: b.x,
          y: b.y + DY,
          width: b.w * 0.7,
          height: b.h * 0.8,
          borderRadius: b.h / 2,
          scaleX: 0.86,
          scaleY: 1.2,
        });
        gsap.set(P.children, {
          opacity: 0,
        });
        tl = gsap
          .timeline()
          .to(
            [cnt, ga],
            {
              scaleY: 1.18,
              transformOrigin: "50% 0%",
              duration: 0.18,
              ease: "power2.out",
            },
            0,
          )
          .to(
            gb,
            {
              y: b.y + DY,
              duration: 0.46,
              ease: "sine.in",
            },
            0,
          )
          .to(
            gb,
            {
              scaleX: 0.86,
              scaleY: 1.2,
              duration: 0.3,
              ease: "power1.in",
            },
            0.1,
          )
          .to(
            [cnt, ga],
            {
              scaleY: 1,
              duration: 0.6,
              ease: "elastic.out(1.2,.3)",
            },
            0.4,
          )
          .set(
            gb,
            {
              opacity: 0,
            },
            0.47,
          )
          .set(
            P,
            {
              opacity: 1,
            },
            0.47,
          )
          .set(
            G,
            {
              opacity: 0,
            },
            0.8,
          )
          .to(
            P,
            {
              scaleX: 1.14,
              scaleY: 0.74,
              duration: 0.07,
              ease: "power1.out",
            },
            0.48,
          )
          .to(
            P,
            {
              scaleX: 1,
              scaleY: 1,
              duration: 0.55,
              ease: "elastic.out(1.1,.4)",
            },
            0.55,
          )
          .to(
            P,
            {
              width: PW,
              duration: 0.75,
              ease: "elastic.out(1,.5)",
            },
            0.52,
          )
          .to(
            P,
            {
              height: PH,
              borderRadius: 26,
              duration: 0.7,
              ease: "elastic.out(1,.55)",
            },
            0.54,
          )
          .to(
            P.children,
            {
              opacity: 1,
              duration: 0.3,
              stagger: 0.05,
            },
            0.72,
          );
      } else {
        gsap.set(G, {
          opacity: 1,
        });
        gsap.set(gb, {
          opacity: 0,
          x: b.x,
          y: b.y + DY,
          width: b.w * 0.7,
          height: b.h * 0.8,
          borderRadius: b.h / 2,
          scaleX: 0.9,
          scaleY: 1.2,
        });
        tl = gsap
          .timeline()
          .to(
            P.children,
            {
              opacity: 0,
              duration: 0.12,
            },
            0,
          )
          .to(
            P,
            {
              width: b.w * 0.7,
              height: b.h * 0.8,
              borderRadius: b.h / 2,
              duration: 0.26,
              ease: "power3.in",
            },
            0.04,
          )
          .set(
            P,
            {
              opacity: 0,
              display: "none",
            },
            0.3,
          )
          .set(
            gb,
            {
              opacity: 1,
            },
            0.3,
          )
          .to(
            gb,
            {
              y: b.y,
              scaleX: 1,
              scaleY: 1,
              duration: 0.32,
              ease: "power2.in",
            },
            0.3,
          )
          .fromTo(
            [cnt, ga],
            {
              scaleY: 1.2,
              transformOrigin: "50% 0%",
            },
            {
              scaleY: 1,
              duration: 0.6,
              ease: "elastic.out(1.1,.36)",
            },
            0.6,
          )
          .set(
            G,
            {
              opacity: 0,
            },
            0.66,
          );
      }
    };
    cnt.addEventListener("click", () => toggle(!open), false);
    cnt.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          toggle(!open);
        }
      },
      false,
    );
    P.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        const a = b.dataset.a;
        if (a === "s-") pick = (pick - 1 + N) % N;
        if (a === "s+") pick = (pick + 1) % N;
        if (a === "t-") secs = Math.max(0, secs - 5);
        if (a === "t+") secs = Math.min(120, secs + 5);
        if (a === "go") {
          const t = pick;
          toggle(false);
          if (t !== deck.cur) go(t);
          return;
        }
        show();
        if (a[0] === "t") arm();
        if (!still)
          gsap.fromTo(
            b,
            {
              scale: 0.8,
            },
            {
              scale: 1,
              duration: 0.4,
              ease: "elastic.out(1,.4)",
            },
          );
      },
      false,
    );
    deck.listen(
      window,
      "pointerdown",
      (e) => {
        if (open && !P.contains(e.target) && !cnt.contains(e.target)) toggle(false);
      },
      false,
    );
    deck.listen(
      window,
      "keydown",
      (e) => {
        if (!open) return;
        if (e.key === "Escape") {
          toggle(false);
          return;
        }
        if (/^\d$/.test(e.key)) {
          const n = +(String(pick + 1) + e.key) % 100,
            v = n >= 1 && n <= N ? n : +e.key;
          if (v >= 1) {
            pick = v - 1;
            show();
          }
          e.stopPropagation();
        }
        if (e.key === "Enter" && !e.target.closest("button")) {
          const t = pick;
          toggle(false);
          if (t !== deck.cur) go(t);
        }
      },
      true,
    );
  }
}
