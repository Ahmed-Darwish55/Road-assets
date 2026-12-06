// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * Slide counter: jump to a slide by number and auto-advance timer.
 */
export default function counter(deck: DeckContext) {
  const { $, N, go, stage, still } = deck;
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
    /* v171 · the stage is stageW wide (not 1600) since the fluid layout: measure in its real units so the drop leaves the counter's own centre on every screen */
    const box = () => {
      const s = stage.getBoundingClientRect(),
        k = deck.stageW / s.width,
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
      /* v180 · the counter itself becomes the panel, as Safari's menu grows out of its button: a blurred glass pill that stretches down first and widens a moment later, overshoots and settles sharp; closing gathers it back into a tall pill that is drawn into the counter */
      gsap.set(G, {
        opacity: 0,
      });
      const cy = b.y + DY;
      if (o) {
        pick = deck.cur;
        show();
        gsap.set(P, {
          display: "block",
          opacity: 1,
          xPercent: -50,
          yPercent: -50,
          x: b.x,
          y: b.y,
          width: b.w,
          height: b.h,
          borderRadius: b.h / 2,
          scaleX: 1,
          scaleY: 1,
          filter: "blur(7px)",
        });
        gsap.set(P.children, {
          opacity: 0,
          filter: "blur(6px)",
        });
        tl = gsap
          .timeline()
          .to(
            cnt,
            {
              scaleX: 1.06,
              scaleY: 0.92,
              duration: 0.12,
              ease: "power2.out",
            },
            0,
          )
          .to(
            cnt,
            {
              scaleX: 1,
              scaleY: 1,
              duration: 0.55,
              ease: "elastic.out(1.1,.4)",
            },
            0.12,
          )
          .to(
            P,
            {
              y: cy,
              duration: 0.5,
              ease: "elastic.out(1,.78)",
            },
            0,
          )
          .to(
            P,
            {
              height: PH,
              duration: 0.58,
              ease: "elastic.out(1.05,.62)",
            },
            0,
          )
          .to(
            P,
            {
              width: PW,
              duration: 0.62,
              ease: "elastic.out(1.05,.6)",
            },
            0.07,
          )
          .to(
            P,
            {
              borderRadius: 26,
              duration: 0.35,
              ease: "power2.out",
            },
            0.05,
          )
          .to(
            P,
            {
              filter: "blur(0px)",
              duration: 0.26,
              ease: "power2.out",
            },
            0.12,
          )
          .to(
            P.children,
            {
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.28,
              stagger: 0.04,
              ease: "power2.out",
            },
            0.16,
          )
          .set(P, {
            clearProps: "filter",
          });
      } else {
        tl = gsap
          .timeline()
          .to(
            P.children,
            {
              opacity: 0,
              filter: "blur(6px)",
              duration: 0.14,
              ease: "power1.in",
            },
            0,
          )
          .to(
            P,
            {
              filter: "blur(6px)",
              duration: 0.18,
            },
            0.04,
          )
          .to(
            P,
            {
              width: b.w * 0.72,
              borderRadius: b.h / 2,
              duration: 0.2,
              ease: "power2.in",
            },
            0.04,
          )
          .to(
            P,
            {
              height: b.h,
              y: b.y,
              duration: 0.26,
              ease: "power3.in",
            },
            0.1,
          )
          .to(
            P,
            {
              width: b.w,
              duration: 0.12,
              ease: "power1.out",
            },
            0.26,
          )
          .to(
            P,
            {
              opacity: 0,
              duration: 0.08,
            },
            0.32,
          )
          .set(
            P,
            {
              display: "none",
              clearProps: "filter",
            },
            0.4,
          )
          .fromTo(
            cnt,
            {
              scaleX: 0.94,
              scaleY: 1.1,
            },
            {
              scaleX: 1,
              scaleY: 1,
              duration: 0.6,
              ease: "elastic.out(1.1,.36)",
            },
            0.32,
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
