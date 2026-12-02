// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «features» — مميزات المنصة لمتخذ القرار
 * Reads from the project JSON: features
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, still } = deck;
  const { features } = deck.data;
  const FTY = (i) => (i < 5 ? 52 + i * 55 : 356 + (i - 5) * 55);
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
       `<path d="M${c[1]} 476V446" stroke="var(--gold-hi)" stroke-width="2.5" stroke-dasharray="5 5" class="ftflow"/><rect x="${c[1] - 19}" y="476" width="38" height="38" rx="10" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="1.8"/>${AIC(c[0], c[1], 495, "var(--gold-hi)", 0.85)}`,
   )
   .join("")}</g>
 <g transform="translate(-318.4 -34) scale(1.2)">
 <g class="fx" id="fx0"><rect x="407" y="70" width="540" height="330" rx="16" fill="#0b1210" stroke="#e3c64a" stroke-width="3"/></g>
 <rect x="419" y="82" width="516" height="306" rx="7" fill="#14231f"/><rect x="419" y="82" width="516" height="28" rx="7" fill="#4D7F71"/><text x="924" y="101" text-anchor="start" font-size="13.5" font-weight="900" fill="#fff">المنصة الموحّدة</text>
 <g class="fx" id="fx4"><rect x="428" y="87" width="60" height="18" rx="9" fill="rgba(0,0,0,.35)"/><rect x="458" y="87" width="30" height="18" rx="9" fill="#e3c64a"/><text x="473" y="100.500" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1a1a12">ع</text><text x="443" y="100" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">EN</text></g>
 <g class="fx" id="fx3"><rect x="429" y="120" width="160" height="60" rx="7" fill="rgba(255,255,255,.07)"/><circle cx="563" cy="143" r="14" fill="#35594f" stroke="#e3c64a" stroke-width="2"/>${AIC("user", 563, 143, "#fff", 0.72)}<text x="540" y="141" text-anchor="start" font-size="12.5" font-weight="900" fill="#fff">التنفيذي</text><rect x="470" y="147" width="70" height="5" rx="2.500" fill="rgba(255,255,255,.3)"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${445 + i * 17}" cy="168" r="5.500" fill="${i == 3 ? "#e3c64a" : "rgba(255,255,255,.22)"}"/>`).join("")}</g>
 <g class="fx" id="fx1"><rect x="429" y="188" width="160" height="104" rx="7" fill="#1d3a4a"/><rect x="429" y="232" width="160" height="60" fill="#18211e"/><path d="M503 232h12L574 292H444Z" fill="#2c3633"/><path d="M503 232L444 292M515 232L574 292" stroke="#B99C16" stroke-width="1.3"/><path class="cdash" d="M509 234V292" stroke="#f3f1e8" stroke-opacity=".8" stroke-width="2" stroke-dasharray="5 8"/><rect x="519" y="262" width="20" height="12" rx="3" fill="#dfe5e7"/><rect x="429" y="188" width="160" height="104" rx="7" fill="none" stroke="rgba(255,255,255,.18)"/><circle class="ftrec" cx="441" cy="200" r="4.500" fill="#ff5a4d"/><text x="451" y="204" text-anchor="end" font-size="10.5" font-weight="900" fill="#fff">مباشر</text></g>
 ${[0, 1].map((i) => `<rect x="429" y="${300 + i * 42}" width="160" height="36" rx="7" fill="rgba(255,255,255,.07)"/><rect x="${579 - [70, 96][i]}" y="${308 + i * 42}" width="${[70, 96][i]}" height="5" rx="2.500" fill="rgba(255,255,255,.35)"/><rect x="${579 - [110, 84][i]}" y="${319 + i * 42}" width="${[110, 84][i]}" height="8" rx="4" fill="${["#e3c64a", "#7fb5a5"][i]}"/>`).join("")}
 <g class="fx" id="fx2"><rect x="598" y="120" width="327" height="258" rx="7" fill="#1c2f2a"/><path d="M598 300C680 262 720 320 790 262S880 196 925 206" fill="none" stroke="#e3c64a" stroke-width="3.5"/><path d="M668 120C686 200 726 280 700 378" fill="none" stroke="#7fb5a5" stroke-width="2.5"/><path d="M846 120C826 210 872 290 858 378" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2.2" stroke-dasharray="5 6"/>${[
   [700, 238, "#e3c64a"],
   [836, 176, "#8fd6c2"],
   [866, 322, "#8fd6c2"],
   [640, 180, "#e3c64a"],
 ]
   .map((q) => `<path d="M${q[0]} ${q[1]}c-9-10-9-19 0-19s9 9 0 19z" fill="${q[2]}" stroke="#14231f" stroke-width="1.2"/>`)
   .join(
     "",
   )}<circle class="ftping" cx="776" cy="276" r="8" fill="none" stroke="#ff7b6e" stroke-width="2.5"/><circle cx="776" cy="276" r="6.500" fill="#ff5a4d" stroke="#fff" stroke-width="1.5"/></g>
 <g class="fx" id="fx6"><circle cx="424" cy="393" r="23" fill="#4D7F71" stroke="#e3c64a" stroke-width="3"/>${AIC("shield", 424, 393, "#fff", 1.05)}</g>
 <rect class="fring" id="fr0" x="400" y="63" width="554" height="344" rx="21"/><rect class="fring" id="fr1" x="425" y="184" width="168" height="112" rx="10"/><rect class="fring" id="fr2" x="594" y="116" width="335" height="266" rx="10"/><rect class="fring" id="fr3" x="425" y="116" width="168" height="68" rx="10"/><rect class="fring" id="fr4" x="423" y="83" width="70" height="26" rx="13"/><circle class="fring" id="fr6" cx="424" cy="393" r="29"/>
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
