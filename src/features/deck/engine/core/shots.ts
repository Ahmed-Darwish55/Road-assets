// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * The real screens of the platform, and the one way a picture is enlarged.
 *
 * Reads deck.assets.shots (assets/shots/<key>.jpg).
 * Publishes SK · shotImg · shotNow · glassOpen · glassShut · glassKill.
 */
export default function shots(deck: DeckContext) {
  const { $, stage, still } = deck;
  const SHOTS = deck.assets.shots || {};
  deck.SHOTS = SHOTS;
  /* v137 · every screen comes in both themes and follows the deck's theme. Keys: v41… are dark with a light twin v41L…; ar / en are light with dark twins arD / enD */
  const SK = (k) => (k === "ar" || k === "en" ? [k + "D", k] : [k, k + "L"]);
  deck.SK = SK;
  const shotImg = (k, cls = "") =>
    `<img class="tdk ${cls}" src="${SHOTS[SK(k)[0]]}" alt="" draggable="false"><img class="tlt ${cls}" src="${SHOTS[SK(k)[1]]}" alt="" draggable="false">`;
  deck.shotImg = shotImg;
  const shotNow = (k) => SHOTS[SK(k)[document.documentElement.dataset.theme === "light" ? 1 : 0]];
  deck.shotNow = shotNow;
  /* v158 · every picture opens the same way, like liquid glass: it leaves the place it was pressed, springs to the middle and settles with a jelly wobble; a press sends it back to where it came from */
  let gz = null;
  function glassRect(z, from) {
    const k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sc")) || 1,
      a = z.getBoundingClientRect(),
      o = from && from.isConnected ? from.getBoundingClientRect() : null;
    return o && o.width && a.width
      ? {
          x: (o.left + o.width / 2 - a.left - a.width / 2) / k,
          y: (o.top + o.height / 2 - a.top - a.height / 2) / k,
          sx: o.width / a.width,
          sy: o.height / a.height,
        }
      : null;
  }
  function glassOpen(key, from) {
    if (gz && !gz.box.isConnected) gz = null;
    if (gz || !SHOTS[SK(key)[0]]) return;
    const box = document.createElement("div");
    box.className = "shotbox";
    box.innerHTML = `<i class="shb"></i><div class="shz"><img src="${shotNow(key)}" alt=""><i class="shs"></i></div>`;
    stage.appendChild(box);
    const z = box.children[1],
      b = box.firstChild;
    gz = { box, z, b, from };
    box.addEventListener("click", glassShut);
    if (still) return;
    const r = glassRect(z, from) || { x: 0, y: 40, sx: 0.5, sy: 0.5 };
    /* v181 · the same motion as the menu leaving the counter: the picture grows out of the pressed tile as one piece
       (position and both scales on one gentle overshoot, no separate wobbles), a touch of glass blur clears as it arrives */
    gsap.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out" });
    gsap
      .timeline()
      .fromTo(z, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "power1.out" }, 0)
      .fromTo(z, { x: r.x, y: r.y, scaleX: r.sx, scaleY: r.sy }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: "back.out(1.15)" }, 0)
      .fromTo(z, { borderRadius: "28px" }, { borderRadius: "20px", duration: 0.45, ease: "power2.out" }, 0)
      .fromTo(z, { filter: "blur(8px) brightness(1.15)" }, { filter: "blur(0px) brightness(1)", duration: 0.4, ease: "power2.out" }, 0.08)
      .set(z, { clearProps: "filter" })
      .fromTo($(".shs", z), { xPercent: -140, opacity: 1 }, { xPercent: 330, opacity: 0, duration: 0.9, ease: "power2.out" }, 0.3);
  }
  function glassShut() {
    if (!gz) return;
    const { box, z, b, from } = gz;
    gz = null;
    if (still) {
      box.remove();
      return;
    }
    gsap.killTweensOf([z, b, $(".shs", z)]);
    const r = glassRect(z, from) || { x: 0, y: 40, sx: 0.5, sy: 0.5 };
    /* v181 · it travels back to the tile it came from as one piece on a smooth in-out curve, softening and fading only as it lands,
       and the tile takes it with a light bounce — nothing cuts away */
    const tile = from && from.isConnected ? from : null;
    gsap
      .timeline({ onComplete: () => box.remove() })
      .to(z, { x: r.x, y: r.y, scaleX: r.sx, scaleY: r.sy, duration: 0.5, ease: "power3.inOut" }, 0)
      .to(z, { borderRadius: "28px", duration: 0.4, ease: "power2.in" }, 0)
      .to(z, { filter: "blur(6px)", duration: 0.3, ease: "power1.in" }, 0.2)
      .to(z, { opacity: 0, duration: 0.22, ease: "power2.in" }, 0.3)
      .to(b, { opacity: 0, duration: 0.45, ease: "power1.inOut" }, 0.05)
      .add(() => {
        if (tile) gsap.fromTo(tile, { scale: 1.06 }, { scale: 1, duration: 0.55, ease: "elastic.out(1,.55)", clearProps: "scale" });
      }, 0.42);
  }
  /* v176 · an enlarged picture never outlives its slide: leaving a slide removes it at once, with no closing spring */
  function glassKill() {
    if (!gz) return;
    const g = gz;
    gz = null;
    gsap.killTweensOf([g.z, g.b]);
    g.box.remove();
  }
  deck.glassOpen = glassOpen;
  deck.glassShut = glassShut;
  deck.glassKill = glassKill;
  deck.onDestroy(glassKill);
}
