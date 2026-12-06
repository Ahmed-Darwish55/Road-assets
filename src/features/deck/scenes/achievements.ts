// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «achievements» — القدرات الحالية
 * Reads from the project JSON: achievements
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, WIN_I, ic, still } = deck;
  const { achievements } = deck.data;
  /* the capability tabs — a row with no «before» list falls back to the v153/v165 single-panel layout */
  let win = 0;
  return {
    html: `<div class="ba"><div class="tabs" role="tablist">${achievements.map((w, i) => `<button class="tab pop" role="tab" aria-selected="${i == 0}" data-i="${i}"><span class="n">0${i + 1}</span><span class="ti2">${ic(WIN_I[i])}</span>${w.t}</button>`).join("")}</div>
 <div class="panel"><div class="pc before" id="cb"><small>${ic("xC", "currentColor", 2)}قبل</small><h3></h3><ul></ul><span class="wm" id="cbW"></span></div>
 <div class="arrow"><svg viewBox="0 0 56 56" fill="none" stroke="var(--gold-hi)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M44 28H12M24 14L10 28l14 14"/></svg></div>
 <div class="pc after" id="ca"><small>${ic("checkC", "currentColor", 2)}الآن</small><h3></h3><ul></ul><span class="wm" id="caW"></span></div>
 <div class="acts"><button class="btn line" id="permitB" style="display:none">${ic("doc")}<span>صورة الترخيص</span></button><button class="btn" id="go">${ic("screen")}<span>شاهده في النظام</span></button></div></div></div>`,
    on: (tl, sc) => {
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $(".tabs", sc).addEventListener("click", (e) => {
          const t = e.target.closest(".tab");
          if (t) showWin(+t.dataset.i);
        });
        $("#go").addEventListener("click", () => deck.openApp(achievements[win].app, $("#go")));
        $("#permitB").addEventListener("click", deck.openPermit);
      }
      tl.add(() => showWin(win), 0.5);
    },
  };
  function showWin(i, anim = true) {
    win = i;
    const w = achievements[i];
    $$(".ba .tab").forEach((t, k) => t.setAttribute("aria-selected", k == i));
    const fill = (c, arr) => {
      $("h3", c).textContent = w.t;
      $("ul", c).innerHTML = arr.map((x) => `<li>${x}</li>`).join("");
    };
    fill($("#cb"), w.b);
    fill($("#ca"), w.a);
    $(".ba .panel").classList.toggle("solo", !w.b.length);
    $("#permitB").style.display = w.permit ? "" : "none";
    $("#go").style.display = w.app ? "" : "none";
    $("#caW").style.display = w.a.length > 2 ? "none" : "";
    $("#caW").innerHTML = ic(WIN_I[i], "currentColor", 1.3);
    $("#cbW").innerHTML = ic(WIN_I[i], "currentColor", 1.3);
    if (anim && !still) {
      gsap.fromTo(
        "#cb",
        {
          x: 40,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
        },
      );
      gsap.fromTo(
        ".arrow svg",
        {
          x: 30,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          delay: 0.25,
        },
      );
      gsap.fromTo(
        "#ca",
        {
          scale: 0.82,
          opacity: 0,
          transformOrigin: "100% 50%",
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          delay: 0.35,
          ease: "back.out(1.6)",
        },
      );
      gsap.fromTo(
        "#ca li",
        {
          x: 24,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.12,
          delay: 0.6,
        },
      );
      gsap.fromTo(
        "#caW svg",
        {
          scale: 0.5,
          rotate: -15,
          opacity: 0,
        },
        {
          scale: 1,
          rotate: 0,
          opacity: 0.2,
          duration: 0.9,
          delay: 0.7,
          ease: "back.out(1.8)",
        },
      );
    }
  }
});
