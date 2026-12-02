// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import type { DeckContext } from "../types";

/**
 * The truck-permit sample modal.
 */
export default function permit(deck: DeckContext) {
  const { $, mEl, still } = deck;
  deck.openPermit = openPermit;
  deck.closePermit = closePermit;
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
  /* ================= apps ================= */
  const EMBED = deck.options.embedApps;
  deck.EMBED = EMBED;
  const holder = (a) =>
    `<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><body style="margin:0;height:100vh;display:grid;place-content:center;text-align:center;font-family:Cairo,system-ui,sans-serif;background:#f4f5f3;color:#2f5148"><div style="font-size:54px;font-weight:900">${a.n}</div><p style="font-size:24px;color:#76777A;margin-top:14px;line-height:1.8">هنا يُفتح النظام نفسه ويُستخدم مباشرة أمام الحضور.<br>في النسخة الكاملة المرفقة يفتح النموذج الفعلي في هذا المكان.</p></body></html>`;
  deck.holder = holder;
}
