// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «features» — مميزات المنصة لمتخذ القرار
 * Reads from the project JSON: features
 * Shows the platform's real screen (assets/shots/v41 + its light twin v41L) inside the tablet bezel,
 * and the eight feature rows highlight the part of that screen they talk about.
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, SHOTS, SK, still } = deck;
  const { features } = deck.data;
  const FTY = (i) => (i < 5 ? 52 + i * 55 : 356 + (i - 5) * 55);
  /* v130 · the drawn mock-up is gone: the tablet now carries the real unified screen, in the theme on screen */
  const [SHOT_D, SHOT_L] = SK("v41");
  return {
    html: `<svg id="fts" viewBox="0 0 1354 520" style="width:100%;height:100%;display:block;overflow:visible">
 <g id="ftscene">
 <g class="fx" id="fx7"><path d="M143 112H172" stroke="var(--gold-hi)" stroke-width="2.5" stroke-dasharray="5 5" class="ftflow"/><g transform="translate(-709 66) scale(.85)"><path d="M862 78a26 26 0 015-51a38 38 0 0173-10a31 31 0 0157 17a23 23 0 012 44z" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="2.5" stroke-linejoin="round"/>${[0, 1, 2].map((i) => `<rect x="${884 + i * 30}" y="34" width="22" height="26" rx="4" fill="#35594f" stroke="#7fb5a5" stroke-width="1.2"/><circle cx="${895 + i * 30}" cy="42" r="2.5" fill="#e3c64a"/>`).join("")}</g></g>
 <g class="fx" id="fx5">${[
   ["cam", 414],
   ["bars", 494],
   ["tool", 574],
 ]
   .map(
     (c) =>
       `<path d="M${c[1]} 476V427" stroke="var(--gold-hi)" stroke-width="2.5" stroke-dasharray="5 5" class="ftflow"/><rect x="${c[1] - 19}" y="476" width="38" height="38" rx="10" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="1.8"/>${AIC(c[0], c[1], 495, "var(--gold-hi)", 0.85)}`,
   )
   .join("")}</g>
 <g transform="translate(-318.4 -34) scale(1.2)">
 <defs>
  <linearGradient id="ftBez" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34413c"/><stop offset=".5" stop-color="#151d1a"/><stop offset="1" stop-color="#0a0f0d"/></linearGradient>
  <linearGradient id="ftGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3df7c"/><stop offset=".5" stop-color="#b99c16"/><stop offset="1" stop-color="#e3c64a"/></linearGradient>
  <linearGradient id="ftShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <filter id="ftSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".55"/></filter>
  <clipPath id="ftIc"><rect x="419" y="82" width="516" height="290.250" rx="8"/></clipPath>
 </defs>
 <g class="fx" id="fx0"><rect x="407" y="70" width="540" height="314.250" rx="18" fill="url(#ftBez)" filter="url(#ftSh)"/><rect x="407.600" y="70.600" width="538.800" height="313.050" rx="17.500" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.200"/><rect x="413" y="76" width="528" height="302.250" rx="12.500" fill="none" stroke="url(#ftGold)" stroke-width="1.600"/></g>
 <image class="tdk" href="${SHOTS[SHOT_D]}" x="419" y="82" width="516" height="290.250" preserveAspectRatio="xMidYMid slice" clip-path="url(#ftIc)"/><image class="tlt" href="${SHOTS[SHOT_L]}" x="419" y="82" width="516" height="290.250" preserveAspectRatio="xMidYMid slice" clip-path="url(#ftIc)"/><rect x="419" y="82" width="516" height="290.250" rx="8" fill="url(#ftShine)" pointer-events="none"/>
 <g class="fx" id="fx1"></g><g class="fx" id="fx2"></g><g class="fx" id="fx3"></g><g class="fx" id="fx4"></g>
 <g class="fx" id="fx6"><circle cx="424" cy="377" r="27" fill="#e3c64a" fill-opacity=".14"/><circle cx="424" cy="377" r="23" fill="#4D7F71" stroke="url(#ftGold)" stroke-width="3"/>${AIC("shield", 424, 377, "#fff", 1.05)}</g>
 <rect class="fring" id="fr0" x="400" y="63" width="554" height="328" rx="21"/><rect class="fring" id="fr1" x="553" y="111" width="225" height="39" rx="7"/><rect class="fring" id="fr2" x="537" y="109" width="255" height="249" rx="8"/><rect class="fring" id="fr3" x="826" y="86" width="84" height="22" rx="7"/><rect class="fring" id="fr4" x="907" y="85" width="26" height="284" rx="8"/><circle class="fring" id="fr6" cx="424" cy="377" r="29"/>
 </g>
 <rect class="fring" id="fr5" x="383" y="466" width="222" height="54" rx="14"/><rect class="fring" id="fr7" x="0" y="66" width="150" height="76" rx="16"/>
 </g>
 ${[
   ["ما يراه المستخدم", 14],
   ["ما يقوم عليه", 318],
 ]
   .map(
     (g) =>
       `<text x="1348" y="${g[1] + 5}" text-anchor="start" font-size="14" font-weight="800" fill="var(--gold-hi)">${g[0]}</text><path d="M866 ${g[1]}H${g[1] < 100 ? 1222 : 1250}" stroke="var(--line)" stroke-width="1.5"/>`,
   )
   .join("")}
 ${features
   .map((f, i) => {
     const y = FTY(i);
     return `<g class="ft" data-i="${i}" tabindex="0" role="button" aria-label="${f[1]}"><rect class="ftbg" x="866" y="${y - 25}" width="484" height="50" rx="14"/><path class="ftar" d="M866 ${y - 7}l-9 7 9 7z"/>
  <circle class="fti2" cx="1322" cy="${y}" r="19"/>${AIC(f[0], 1322, y, "var(--gold-hi)", 0.92, 2)}
  <text x="1290" y="${y - 2}" text-anchor="start" font-size="21" font-weight="900" fill="var(--ink)">${f[1]}</text><text x="1290" y="${y + 18}" text-anchor="start" font-size="15" font-weight="600" fill="var(--mute)">${f[2]}</text></g>`;
   })
   .join("")}</svg>`,
    on: (tl, sc) => {
      const ft = $$(".ft", sc),
        fxs = $$(".fx", sc),
        rg = $$(".fring", sc);
      let on = -1,
        tour = true;
      const set = (i) => {
        on = i;
        ft.forEach((g, k) => {
          g.classList.toggle("on", k == i);
          g.classList.toggle("off", i >= 0 && k != i);
        });
        fxs.forEach((g) => g.classList.toggle("off", i >= 0 && g.id !== "fx" + i));
        rg.forEach((g) => g.classList.toggle("on", g.id === "fr" + i));
      };
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        const g = $("#fts", sc),
          h = (e) => {
            const t = e.target.closest(".ft");
            if (t) {
              sc._stop();
              const i = +t.dataset.i;
              sc._set(on === i ? -1 : i);
            }
          };
        g.addEventListener("click", h);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            h(e);
          }
        });
      }
      sc._set = set;
      sc._stop = () => {
        tour = false;
      };
      set(-1);
      tl.from(
        "#ftscene",
        {
          opacity: 0,
          y: 18,
          duration: 0.7,
          ease: "power2.out",
        },
        0.3,
      ).from(
        "#fts>text,#fts>path",
        {
          opacity: 0,
          duration: 0.5,
        },
        0.6,
      );
      tl.from(
        ft,
        {
          opacity: 0,
          x: 26,
          duration: 0.4,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "opacity,transform",
        },
        0.7,
      );
      if (!still) {
        features.forEach((f, i) =>
          tl.call(
            () => {
              if (tour) set(i);
            },
            null,
            1.9 + i * 1.25,
          ),
        );
        tl.call(
          () => {
            if (tour) set(-1);
          },
          null,
          1.9 + 8 * 1.25,
        );
      }
      deck.loop($$(".ftflow", sc), {
        strokeDashoffset: 20,
        duration: 0.8,
        ease: "none",
        repeat: -1,
      });
      deck.loop($$(".ftrec", sc), {
        opacity: 0.2,
        duration: 0.6,
        yoyo: true,
        repeat: -1,
      });
      gsap.set($$(".ftping", sc), {
        scale: 1,
        opacity: 1,
        transformOrigin: "50% 50%",
      });
      deck.loop($$(".ftping", sc), {
        scale: 3,
        opacity: 0,
        duration: 1.5,
        ease: "power1.out",
        repeat: -1,
      });
    },
  };
});
