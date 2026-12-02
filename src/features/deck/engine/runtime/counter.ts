// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * Slide counter: jump to a slide by number and auto-advance timer.
 */
export default function counter(deck: DeckContext) {
  const { N, first, go, still, world } = deck;
  const { chapters } = deck.data;
  /* v98 · where am I: a rail on the left edge — the station, and its slides one under the other with the current one named */
  {
    const rail = document.createElement("nav");
    rail.id = "rail";
    rail.setAttribute("aria-label", "موقعك في العرض");
    world.appendChild(rail);
    let lastC = -1;
    const build = (c) => {
      const a = first[c],
        b = c < 7 ? first[c + 1] : N;
      rail.innerHTML = `<div class="rlh"><b>0${c + 1}</b><span>${chapters[c]}</span></div><ol>${deck.S.slice(a, b)
        .map((x, k) => `<li data-i="${a + k}"><i></i><span>${x.eyebrow && x.eyebrow !== chapters[c] ? x.eyebrow : chapters[c]}</span></li>`)
        .join("")}</ol><em></em>`;
    };
    window.__rail = (i) => {
      const c = deck.S[i].ch,
        raw = !!deck.S[i].raw;
      rail.classList.toggle("off", raw);
      if (c !== lastC) {
        build(c);
        lastC = c;
        if (!still && !raw)
          gsap.from(rail.querySelectorAll(".rlh,li"), {
            opacity: 0,
            x: -14,
            duration: 0.4,
            stagger: 0.04,
            ease: "power2.out",
            delay: 0.3,
          });
      }
      const ls = [...rail.querySelectorAll("li")];
      ls.forEach((l) => {
        const k = +l.dataset.i;
        l.classList.toggle("on", k === i);
        l.classList.toggle("done", k < i);
      });
      rail.querySelector("em").textContent = `${i - first[c] + 1} / ${ls.length}`;
    };
    rail.addEventListener(
      "click",
      (e) => {
        const l = e.target.closest("li");
        if (l) go(+l.dataset.i);
      },
      false,
    );
    window.__rail(deck.cur);
  }
}
