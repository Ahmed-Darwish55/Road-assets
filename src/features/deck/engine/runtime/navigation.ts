// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * Slide lifecycle: enter / leave timelines, counter, station zoom between chapters, keyboard.
 */
export default function navigation(deck: DeckContext) {
  const { $, $$, AGD, AGP, AIC, N, X, roadEl, still, world } = deck;
  const { agenda, chapters } = deck.data;
  deck.enter = enter;
  deck.mark = mark;
  deck.go = go;
  deck.setTheme = setTheme;
  function words(h) {
    if (h.dataset.split) return $$(".w", h);
    h.dataset.split = 1;
    const walk = (n) => {
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((p) => {
            if (!p.trim()) {
              f.appendChild(document.createTextNode(p));
              return;
            }
            const s = document.createElement("span");
            s.className = "w";
            s.textContent = p;
            f.appendChild(s);
          });
          n.replaceChild(f, c);
        } else walk(c);
      });
    };
    walk(h);
    return $$(".w", h);
  }
  deck.cur = 0;
  deck.busy = false;
  let tlNow = null;
  function leave() {
    if (tlNow) {
      tlNow.progress(1, true);
      tlNow.kill();
      tlNow = null;
    }
    clearInterval(deck.typer);
    deck.loops.forEach((l) => l.kill());
    deck.loops = [];
  }
  /* listeners a scene binds for itself are re-bound on every visit, so they never keep stale state */
  let BIND = null;
  const _ael = EventTarget.prototype.addEventListener;
  deck.onDestroy(() => {
    EventTarget.prototype.addEventListener = _ael;
  });
  EventTarget.prototype.addEventListener = function (t, f, o) {
    if (BIND && o === undefined && this instanceof Element && BIND.sc.contains(this))
      o = {
        signal: BIND.signal,
      };
    return _ael.call(this, t, f, o);
  };
  function enter(i) {
    const sc = $("#s" + i);
    if (sc._ctx) {
      sc._ctx.revert();
      sc._ctx = null;
    }
    let tl;
    sc._ctx = gsap.context(() => {
      tl = gsap.timeline();
      tlNow = tl;
      const pre = deck.S[i].on; // builds SVG on first visit, so run before querying classes
      if (pre) {
        const sub = gsap.timeline();
        if (sc._ac) sc._ac.abort();
        sc._ac = new AbortController();
        delete sc.dataset.b;
        BIND = {
          sc,
          signal: sc._ac.signal,
        };
        try {
          pre(sub, sc);
        } finally {
          BIND = null;
        }
        tl.add(sub, 0);
      }
      const q = (s) => $$(s, sc);
      if (q("[data-in]").length)
        tl.from(
          q("[data-in]"),
          {
            y: 30,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
          },
          0.1,
        );
      if (q(".words").length)
        tl.from(
          words(q(".words")[0]),
          {
            yPercent: 110,
            opacity: 0,
            rotate: 4,
            duration: 0.8,
            stagger: 0.09,
            ease: "back.out(1.5)",
          },
          0.3,
        );
      if (q(".pop").length)
        tl.from(
          q(".pop"),
          {
            scale: 0.4,
            opacity: 0,
            transformOrigin: "50% 50%",
            duration: 0.55,
            stagger: {
              amount: Math.min(1.1, q(".pop").length * 0.09),
            },
            ease: "back.out(1.7)",
            clearProps: "transform,opacity",
          },
          0.35,
        );
      if (q(".rise").length)
        tl.from(
          q(".rise"),
          {
            x: 30,
            opacity: 0,
            duration: 0.4,
            stagger: 0.07,
            ease: "power2.out",
          },
          0.8,
        );
      if (q(".grow").length)
        tl.from(
          q(".grow"),
          {
            scaleY: 0,
            scaleX: 0.2,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.4)",
          },
          0.6,
        );
      if (q(".fade").length)
        tl.from(
          q(".fade"),
          {
            opacity: 0,
            duration: 0.5,
            stagger: 0.05,
          },
          0.7,
        );
      q(".draw").forEach((p) => {
        const l = p.getTotalLength();
        tl.fromTo(
          p,
          {
            strokeDasharray: l,
            strokeDashoffset: l,
          },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: "power2.inOut",
          },
          0.3,
        );
      });
      q("svg.idraw").forEach((sv, k) =>
        [...sv.children].forEach((p) => {
          if (!p.getTotalLength) return;
          const l = p.getTotalLength() + 1;
          tl.fromTo(
            p,
            {
              strokeDasharray: l,
              strokeDashoffset: l,
            },
            {
              strokeDashoffset: 0,
              duration: 0.9,
              ease: "power2.out",
            },
            0.6 + k * 0.05,
          );
        }),
      );
      q("[data-n]").forEach((b) => {
        const o = {
            v: 0,
          },
          n = +b.dataset.n;
        tl.to(
          o,
          {
            v: n,
            duration: 1.3,
            ease: "power2.out",
            onUpdate() {
              b.textContent = Math.round(o.v).toLocaleString("en") + (b.dataset.s || "");
            },
          },
          0.6,
        );
      });
      if (still) tl.progress(1);
    });
  }
  function mark(i) {
    const c = deck.S[i].ch;
    $$(".post").forEach((p, k) => p.classList.toggle("on", k <= c));
    {
      const cu = $("#cur"),
        v = String(i + 1).padStart(2, "0");
      if (cu.textContent !== v && !still) {
        gsap
          .timeline()
          .to(cu, {
            rotationX: 90,
            duration: 0.14,
            ease: "power2.in",
            transformPerspective: 300,
          })
          .add(() => (cu.textContent = v))
          .fromTo(
            cu,
            {
              rotationX: -90,
            },
            {
              rotationX: 0,
              duration: 0.34,
              ease: "back.out(2.4)",
            },
          );
      } else cu.textContent = v;
    }
    if (window.__cnt) window.__cnt(i);
    if (window.__rail) window.__rail(i);
    $("#chap").textContent = chapters[c];
  }
  /* v84 · between stations the deck pulls back to the map of the eight stations, drives to the next one and goes into it */
  let zm = null;
  let zmT = null;
  let zmO = {
    t: 0,
  };
  let zmPut = null;
  function zmBuild() {
    zm = document.createElement("div");
    zm.id = "zmap";
    zm.innerHTML = `<svg viewBox="0 0 1354 552"><path d="${AGD}" fill="none" stroke="#B99C16" stroke-width="54"/><path id="zmP" d="${AGD}" fill="none" stroke="#1b2522" stroke-width="47"/><path d="${AGD}" fill="none" stroke="#f3f1e8" stroke-opacity=".65" stroke-width="3" stroke-dasharray="22 18"/>
  ${agenda
    .map((x, i) => {
      const [px, py] = AGP[i],
        up = !(i % 2),
        ty = up ? py - 118 : py + 92;
      return `<g class="zst" data-c="${i}"><circle class="zhalo" cx="${px}" cy="${py}" r="37"/><circle class="zc" cx="${px}" cy="${py}" r="37"/>${AIC(x[0], px, py, "currentColor", 1.35, 1.8)}<text x="${px}" y="${ty}" text-anchor="middle" font-size="30" font-weight="900" class="zn" style="direction:ltr">0${i + 1}</text><text x="${px}" y="${ty + 36}" text-anchor="middle" font-size="25" font-weight="900" class="zt">${x[1]}</text></g>`;
    })
    .join("")}
  <g id="zmCar"><circle r="23" fill="#14231f" stroke="#e3c64a" stroke-width="2.5"/><path d="M-13 0L9 -10L3 0L9 10Z" fill="#e3c64a"/></g></svg>`;
    world.insertBefore(zm, roadEl);
    const P = $("#zmP", zm),
      L = P.getTotalLength(),
      tx = (x) => {
        let lo = 0,
          hi = L;
        for (let k = 0; k < 24; k++) {
          const m = (lo + hi) / 2;
          P.getPointAtLength(m).x > x ? (lo = m) : (hi = m);
        }
        return lo;
      };
    zmT = AGP.map((q) => tx(q[0]));
    const car = $("#zmCar", zm);
    zmPut = () => {
      const q = P.getPointAtLength(zmO.t),
        q2 = P.getPointAtLength(Math.min(L, zmO.t + 2));
      car.setAttribute(
        "transform",
        `translate(${q.x} ${q.y}) rotate(${(Math.atan2(q2.y - q.y, q2.x - q.x) * 180) / Math.PI + 180 + (zmO.back ? 180 : 0)})`,
      );
    };
  }
  function zoomGo(i, from, to, done) {
    if (!zm) zmBuild();
    const a = deck.S[deck.cur].ch,
      b = deck.S[i].ch,
      Z = 6,
      org = (c) => `${AGP[c][0]}px ${AGP[c][1] + 62}px`,
      D = 0.75 + 0.14 * Math.abs(b - a),
      st = $$(".zst", zm);
    const paint = (c, hot) =>
      st.forEach((x, k) => {
        x.classList.toggle("on", k <= c);
        x.classList.toggle("hot", k === hot);
      });
    paint(a, a);
    zmO.t = zmT[a];
    zmO.back = b < a;
    zmPut();
    gsap.killTweensOf([zm, zmO]);
    gsap.set(zm, {
      display: "block",
      opacity: 0,
      scale: Z,
      transformOrigin: org(a),
    });
    gsap
      .timeline()
      /* out of the station */ .to(
        from,
        {
          scale: 0.1,
          opacity: 0,
          transformOrigin: org(a),
          duration: 0.5,
          ease: "power2.in",
        },
        0,
      )
      .to(
        zm,
        {
          opacity: 1,
          duration: 0.3,
          ease: "power1.out",
        },
        0.22,
      )
      .to(
        zm,
        {
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
        },
        0.22,
      )
      /* along the road to the next one */ .to(
        zmO,
        {
          t: zmT[b],
          duration: D,
          ease: "power2.inOut",
          onUpdate: zmPut,
        },
        0.95,
      )
      .add(() => paint(Math.max(a, b), b), 0.95 + D * 0.75)
      .set(
        zm,
        {
          transformOrigin: org(b),
        },
        1.1 + D,
      )
      /* and into it */ .to(
        zm,
        {
          scale: Z,
          duration: 0.6,
          ease: "power3.in",
        },
        1.2 + D,
      )
      .to(
        zm,
        {
          opacity: 0,
          duration: 0.22,
          ease: "power1.in",
        },
        1.58 + D,
      )
      .add(() => {
        done();
        gsap.fromTo(
          to,
          {
            scale: 0.1,
            opacity: 0,
            transformOrigin: org(b),
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity,transformOrigin",
          },
        );
      }, 1.62 + D)
      .set(
        zm,
        {
          display: "none",
        },
        1.9 + D,
      );
  }
  function go(i) {
    if (deck.busy || i === deck.cur || i < 0 || i >= N || deck.live || deck.modal) return;
    deck.busy = true;
    const from = $("#s" + deck.cur),
      to = $("#s" + i),
      dir = i > deck.cur ? 1 : -1;
    leave();
    const done = () => {
      from.classList.remove("on");
      gsap.set(from, {
        clearProps: "all",
      });
      to.classList.add("on");
      deck.cur = i;
      mark(i);
      enter(i);
      deck.busy = false;
    };
    if (still) {
      gsap.set("#car", {
        x: X(i) + 40,
      });
      done();
      return;
    }
    gsap.to("#dash", {
      strokeDashoffset: "+=" + -dir * 430,
      duration: 0.9,
      ease: "power2.inOut",
    });
    gsap.to("#car", {
      x: X(i) + 40,
      duration: 0.9,
      ease: "power2.inOut",
    });
    gsap.to("#car path", {
      scaleX: dir,
      transformOrigin: "50% 50%",
      duration: 0.2,
    });
    if (deck.S[deck.cur].ch !== deck.S[i].ch) {
      zoomGo(i, from, to, done);
      return;
    }
    gsap.to(from, {
      x: dir * 90,
      opacity: 0,
      duration: 0.38,
      ease: "power2.in",
      onComplete: done,
    });
    gsap.fromTo(
      to,
      {
        x: -dir * 90,
      },
      {
        x: 0,
        duration: 0.55,
        delay: 0.38,
        ease: "power3.out",
      },
    );
  }
  $("#next").onclick = () => go(deck.cur + 1);
  $("#prev").onclick = () => go(deck.cur - 1);
  function replay() {
    if (deck.busy || deck.live || deck.modal) return;
    leave();
    enter(deck.cur);
  }
  $("#rp").onclick = (e) => {
    replay();
    e.currentTarget.blur();
  };
  deck.listen(window, "keydown", (e) => {
    if (e.key === "Escape") {
      if (deck.modal) {
        deck.closePermit();
        return;
      }
      if (deck.live) {
        deck.closeApp();
        return;
      }
    }
    if (deck.live || deck.modal) return;
    if (e.key === "ArrowLeft" || e.key === "PageDown" || (e.key === " " && !e.target.closest("button"))) {
      e.preventDefault();
      go(deck.cur + 1);
    } else if (["ArrowRight", "PageUp"].includes(e.key)) {
      e.preventDefault();
      go(deck.cur - 1);
    } else if (e.key === "t" || e.key === "T" || e.key === "ف") setTheme(deck.theme === "dark" ? "light" : "dark", e);
    else if (e.code === "KeyR" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      replay();
    } else if (e.key === "Home") go(0);
    else if (e.key === "End") go(N - 1);
  });
  const root = document.documentElement;
  deck.theme = "dark";
  try {
    deck.theme = localStorage.getItem(deck.options.themeKey) || "dark";
  } catch (e) {}
  function setTheme(t, ev) {
    const apply = () => {
      deck.theme = t;
      root.dataset.theme = t;
      try {
        localStorage.setItem(deck.options.themeKey, t);
      } catch (e) {}
    };
    if (still || !document.startViewTransition || !ev) {
      apply();
      return;
    }
    const r = $("#th").getBoundingClientRect(),
      x = r.left + r.width / 2,
      y = r.top + r.height / 2,
      R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const dark = t === "dark",
      small = `circle(0 at ${x}px ${y}px)`,
      big = `circle(${R}px at ${x}px ${y}px)`;
    root.classList.toggle("to-dark", dark);
    const vt = document.startViewTransition(apply);
    vt.ready
      .then(() =>
        root.animate(
          {
            clipPath: dark ? [big, small] : [small, big],
          },
          {
            duration: 750,
            easing: "cubic-bezier(.4,0,.2,1)",
            fill: "both",
            pseudoElement: dark ? "::view-transition-old(root)" : "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {});
    vt.finished.finally(() => root.classList.remove("to-dark"));
  }
}
