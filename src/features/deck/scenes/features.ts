// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «features» — مميزات المنصة لمتخذ القرار
 * Reads from the project JSON: features
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, MAPD, still } = deck;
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
 <defs>
  <linearGradient id="ftBez" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34413c"/><stop offset=".5" stop-color="#151d1a"/><stop offset="1" stop-color="#0a0f0d"/></linearGradient>
  <linearGradient id="ftGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3df7c"/><stop offset=".5" stop-color="#b99c16"/><stop offset="1" stop-color="#e3c64a"/></linearGradient>
  <linearGradient id="ftTop" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b6a5d"/><stop offset="1" stop-color="#5f9a89"/></linearGradient>
  <linearGradient id="ftGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient>
  <radialGradient id="ftMap" cx=".55" cy=".45" r=".8"><stop offset="0" stop-color="#27483f"/><stop offset="1" stop-color="#101c19"/></radialGradient>
  <linearGradient id="ftSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a3442"/><stop offset="1" stop-color="#3d6373"/></linearGradient>
  <linearGradient id="ftArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c64a" stop-opacity=".45"/><stop offset="1" stop-color="#e3c64a" stop-opacity="0"/></linearGradient>
  <linearGradient id="ftShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <filter id="ftSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".55"/></filter>
  <filter id="ftGl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter>
  <clipPath id="ftMc"><rect x="598" y="120" width="327" height="258" rx="9"/></clipPath><clipPath id="ftCc"><rect x="429" y="188" width="160" height="104" rx="9"/></clipPath>
 </defs>
 <g class="fx" id="fx0"><rect x="407" y="70" width="540" height="330" rx="18" fill="url(#ftBez)" filter="url(#ftSh)"/><rect x="407.6" y="70.6" width="538.8" height="328.8" rx="17.5" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"/><rect x="413" y="76" width="528" height="318" rx="12.5" fill="none" stroke="url(#ftGold)" stroke-width="1.6"/></g>
 <rect x="419" y="82" width="516" height="306" rx="8" fill="#0f1a17"/><path d="M419 112V90a8 8 0 018-8h500a8 8 0 018 8v22z" fill="url(#ftTop)"/><path d="M419 112H935" stroke="#e3c64a" stroke-opacity=".7" stroke-width="1.2"/>
 <circle cx="796" cy="97" r="6.5" fill="none" stroke="#f0d968" stroke-width="1.6"/><path d="M796 92.5v9M791.500 97h9" stroke="#f0d968" stroke-width="1.2"/><text x="924" y="101.500" text-anchor="start" font-size="13.5" font-weight="900" fill="#fff">المنصة الموحّدة</text>
 ${[0, 1, 2].map((i) => `<rect x="${660 + i * 30}" y="94" width="${[22, 16, 26][i]}" height="5" rx="2.500" fill="#fff" fill-opacity="${i ? ".28" : ".6"}"/>`).join("")}
 <g class="fx" id="fx4"><rect x="428" y="88" width="60" height="18" rx="9" fill="rgba(0,0,0,.34)" stroke="#fff" stroke-opacity=".3" stroke-width=".8"/><rect x="458" y="88" width="30" height="18" rx="9" fill="url(#ftGold)"/><text x="473" y="101.500" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1a1a12">ع</text><text x="443" y="101" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff">EN</text></g>
 <g class="fx" id="fx3"><rect x="429" y="120" width="160" height="60" rx="9" fill="url(#ftGlass)" stroke="#fff" stroke-opacity=".2" stroke-width=".9"/><circle cx="563" cy="143" r="15" fill="#2c4f45" stroke="url(#ftGold)" stroke-width="2"/>${AIC("user", 563, 143, "#fff", 0.72)}<text x="540" y="141" text-anchor="start" font-size="12.5" font-weight="900" fill="#fff">التنفيذي</text><rect x="470" y="147" width="70" height="4.500" rx="2.250" fill="#fff" fill-opacity=".3"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${437 + i * 29}" y="164" width="24" height="7" rx="3.500" fill="${i == 3 ? "#e3c64a" : "#fff"}" fill-opacity="${i == 3 ? 1 : 0.2}"/>`).join("")}</g>
 <g class="fx" id="fx1"><g clip-path="url(#ftCc)"><rect x="429" y="188" width="160" height="104" fill="url(#ftSky)"/><path d="M429 236l34-16 22 10 30-20 34 18 40-12v20H429z" fill="#22383f"/><rect x="429" y="234" width="160" height="58" fill="#1a2421"/><path d="M501 234h16L582 292H436Z" fill="#303b38"/><path d="M501 234L436 292M517 234L582 292" stroke="#e3c64a" stroke-width="1.4"/><path class="cdash" d="M509 236V292" stroke="#f3f1e8" stroke-opacity=".85" stroke-width="2" stroke-dasharray="5 8"/><rect x="520" y="258" width="22" height="13" rx="3.500" fill="#e9eeee"/><rect x="523" y="254" width="16" height="6" rx="2.500" fill="#cfd8d8"/><rect x="484" y="244" width="11" height="7" rx="2" fill="#c7b25a"/><rect x="429" y="188" width="160" height="104" fill="url(#ftShine)"/><rect x="429" y="274" width="160" height="18" fill="#000" fill-opacity=".38"/><rect x="437" y="281" width="46" height="4" rx="2" fill="#fff" fill-opacity=".55"/><rect x="549" y="281" width="32" height="4" rx="2" fill="#fff" fill-opacity=".3"/></g><path d="M436 204v-9h9M436 258v9h9M582 258v9h-9" fill="none" stroke="#f0d968" stroke-width="1.5" stroke-linecap="round"/><rect x="429.500" y="188.500" width="159" height="103" rx="8.500" fill="none" stroke="#fff" stroke-opacity=".24"/><rect x="536" y="193" width="47" height="16" rx="8" fill="#000" fill-opacity=".45"/><circle class="ftrec" cx="575" cy="201" r="3.800" fill="#ff5a4d"/><text x="568" y="205" text-anchor="start" font-size="10" font-weight="900" fill="#fff">مباشر</text></g>
 <rect x="429" y="300" width="160" height="36" rx="9" fill="url(#ftGlass)" stroke="#fff" stroke-opacity=".2" stroke-width=".9"/><path d="M437 328l14-6 13 3 14-10 13 5 14-9 13 4 14-8 13 3 12-6V330H437z" fill="url(#ftArea)"/><path d="M437 328l14-6 13 3 14-10 13 5 14-9 13 4 14-8 13 3 12-6" fill="none" stroke="#e3c64a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="567" cy="304" r="2.800" fill="#f0d968"/>
 <rect x="429" y="342" width="160" height="36" rx="9" fill="url(#ftGlass)" stroke="#fff" stroke-opacity=".2" stroke-width=".9"/>${[
   0, 1, 2, 3, 4, 5, 6, 7, 8,
 ]
   .map((i) => {
     const h = [9, 14, 11, 18, 13, 20, 15, 22, 17][i];
     return `<rect x="${441 + i * 12}" y="${372 - h}" width="7" height="${h}" rx="2" fill="${i > 6 ? "#8fd6c2" : "#7fb5a5"}" fill-opacity="${i > 6 ? 1 : 0.55}"/>`;
   })
   .join(
     "",
   )}<rect x="551" y="350" width="30" height="5" rx="2.500" fill="#fff" fill-opacity=".4"/><rect x="559" y="360" width="22" height="8" rx="4" fill="#8fd6c2"/>
 <g class="fx" id="fx2"><rect x="598" y="120" width="327" height="258" rx="9" fill="url(#ftMap)"/><g clip-path="url(#ftMc)">
  ${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<path d="M${598 + i * 36.3} 120V378" stroke="#fff" stroke-opacity=".07"/>`).join("")}${[1, 2, 3, 4, 5, 6].map((i) => `<path d="M598 ${120 + i * 36.8}H925" stroke="#fff" stroke-opacity=".07"/>`).join("")}
  <g transform="translate(626 127) scale(.452)"><g>${MAPD.regions.map((d) => `<path d="${d}" fill="#4D7F71" fill-opacity=".3" stroke="#cfe6de" stroke-opacity=".5" stroke-width=".8" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`).join("")}</g>
   ${Object.keys(MAPD.routes)
     .filter((k) => k !== "40")
     .map(
       (k) =>
         `<path d="M${MAPD.routes[k].map((n) => MAPD.cities[n].join(" ")).join("L")}" fill="none" stroke="#9fd0c1" stroke-opacity=".75" stroke-width="1.3" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>`,
     )
     .join("")}
   <path d="M${MAPD.routes["40"].map((n) => MAPD.cities[n].join(" ")).join("L")}" fill="none" stroke="#e3c64a" stroke-width="7" stroke-opacity=".55" vector-effect="non-scaling-stroke" stroke-linejoin="round" filter="url(#ftGl)"/><path d="M${MAPD.routes["40"].map((n) => MAPD.cities[n].join(" ")).join("L")}" fill="none" stroke="#f0d968" stroke-width="2.6" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>
   ${["جدة", "الدمام", "حائل", "أبها", "تبوك"]
     .map((n, i) => {
       const [x, y] = MAPD.cities[n],
         c = i < 2 ? "#f0d968" : "#8fd6c2";
       return `<g transform="translate(${x} ${y}) scale(2.2)"><circle r="6.500" fill="${c}" fill-opacity=".2"/><path d="M0 0c-6.500-7.500-6.500-14 0-14s6.500 6.500 0 14z" fill="${c}" stroke="#10201b" stroke-width=".9"/><circle cy="-8.500" r="2" fill="#10201b"/></g>`;
     })
     .join("")}
   <g transform="translate(${MAPD.cities["الرياض"].join(" ")})"><circle class="ftping" r="16" fill="none" stroke="#ff7b6e" stroke-width="4"/><circle r="13" fill="#ff5a4d" stroke="#fff" stroke-width="3.5"/></g></g></g>
  ${[
    ["layers", 0],
    ["pin", 1],
    ["target", 2],
  ]
    .map(
      ([k, i]) =>
        `<rect x="606" y="${128 + i * 24}" width="20" height="20" rx="6" fill="#0f1a17" fill-opacity=".8" stroke="#fff" stroke-opacity=".28" stroke-width=".8"/>${AIC(k, 616, 138 + i * 24, i ? "#dfe9e5" : "#f0d968", 0.52, 2.2)}`,
    )
    .join("")}
  <g transform="translate(902 143)"><circle r="11" fill="#0f1a17" fill-opacity=".8" stroke="#fff" stroke-opacity=".28" stroke-width=".8"/><path d="M0 -7.500L4 5.500 0 3-4 5.500Z" fill="#f0d968"/></g>
  <path d="M608 366v4h52v-4M634 367v3" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>
  <rect x="598.500" y="120.500" width="326" height="257" rx="8.500" fill="none" stroke="#fff" stroke-opacity=".24"/></g>
 <g class="fx" id="fx6"><circle cx="424" cy="393" r="27" fill="#e3c64a" fill-opacity=".14"/><circle cx="424" cy="393" r="23" fill="#4D7F71" stroke="url(#ftGold)" stroke-width="3"/>${AIC("shield", 424, 393, "#fff", 1.05)}</g>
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
