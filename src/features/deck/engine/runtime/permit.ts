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
      gsap.fromTo(
        ".sheet",
        {
          scale: 0.3,
          rotate: -8,
          opacity: 0,
        },
        {
          scale: 0.74,
          rotate: 0,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.5)",
        },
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
