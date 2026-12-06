// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * The truck-permit sample modal.
 */
export default function permit(deck: DeckContext) {
  const { $, still } = deck;
  deck.openPermit = openPermit;
  deck.closePermit = closePermit;
  /* ================= permit modal ================= */
  const PIMG = deck.assets.permitImage;
  deck.PIMG = PIMG;
  $("#permit .sheet").innerHTML =
    '<img alt="ترخيص مؤقت لعبور شاحنة" src="' + PIMG + '" style="display:block;width:100%;height:100%;object-fit:contain;background:#fff">';
  $("#permit .cap").textContent = "ترخيص مؤقت لعبور شاحنة";
  deck.modal = false;
  const mEl = $("#permit");
  function openPermit() {
    deck.modal = true;
    mEl.classList.add("on");
    still ||
      gsap
        .timeline()
        .fromTo(
          ".sheet",
          {
            opacity: 0,
            rotate: -8,
          },
          {
            opacity: 1,
            rotate: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          0,
        )
        .fromTo(
          ".sheet",
          {
            scaleX: 0.3,
          },
          {
            scaleX: 0.74,
            duration: 1.05,
            ease: "elastic.out(1.05,.6)",
          },
          0,
        )
        .fromTo(
          ".sheet",
          {
            scaleY: 0.3,
          },
          {
            scaleY: 0.74,
            duration: 1.2,
            ease: "elastic.out(1.1,.52)",
          },
          0.03,
        );
    $("#permit .x").focus();
  }
  function closePermit() {
    const end = () => {
      mEl.classList.remove("on");
      deck.modal = false;
    };
    still
      ? end()
      : gsap.to(".sheet", {
          scale: 0.3,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: end,
        });
  }
  $("#permit .x").addEventListener("click", closePermit);
  mEl.addEventListener("click", (e) => {
    if (e.target === mEl) closePermit();
  });
}
