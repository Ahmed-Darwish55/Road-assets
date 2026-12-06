// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * Opening a live system or a data-model tree inside the tablet.
 */
export default function apps(deck: DeckContext) {
  const { $, $$, GLYPH, PAN, SBAR, TREES, bul, dbtns, dock, ic, island, panel, pill, stage, still, world } = deck;
  const { apps } = deck.data;
  deck.openApp = openApp;
  deck.closeApp = closeApp;
  /* ================= apps ================= */
  const EMBED = deck.options.embedApps;
  const holder = (a) =>
    `<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><body style="margin:0;height:100vh;display:grid;place-content:center;text-align:center;font-family:Cairo,system-ui,sans-serif;background:#f4f5f3;color:#2f5148"><div style="font-size:54px;font-weight:900">${a.n}</div><p style="font-size:24px;color:#76777A;margin-top:14px;line-height:1.8">هنا يُفتح النظام نفسه ويُستخدم مباشرة أمام الحضور.<br>في النسخة الكاملة المرفقة يفتح النموذج الفعلي في هذا المكان.</p></body></html>`;
  deck.live = null;
  const appEl = $("#app");
  const frames = $("#frames");
  function rectOf(b) {
    const s = stage.getBoundingClientRect(),
      r = b.getBoundingClientRect(),
      k = deck.stageW / s.width;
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
        /* a data-model tree is its own chunk, fetched the first time it is opened */
        const mode = deck.theme;
        TREES[a.tree]().then((html) => {
          f.srcdoc = html.replace("<head>", "<head><style>" + SBAR + '</style><script>window.__mode="' + mode + '";window.__lang="ar"<\/script>');
        });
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
      k = deck.stageW / s.width,
      r = (btn.classList.contains("app") && !deck.islOpen ? dock : btn).getBoundingClientRect();
    return {
      x: (r.left + r.width / 2 - s.left) * k - deck.stageW / 2,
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
}
