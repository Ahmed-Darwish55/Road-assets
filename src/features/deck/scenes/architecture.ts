// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «architecture» — من الحسّاس على الطريق… إلى شاشة متخذ القرار
 * Reads from the project JSON: — (every label here is part of the drawing)
 * Uses the shared helpers gisIn/gisTx (engine/core/gis) for the platform node's glyph.
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, still, gisIn, gisTx } = deck;
  /* 22 architecture */
  return {
    html: `<svg id="arch" viewBox="0 18 1354 482" style="width:100%;height:100%;display:block">
<defs><linearGradient id="aRd" x1="0" x2="1"><stop offset="0" stop-color="#1f2826" stop-opacity="0"/><stop offset=".22" stop-color="#1f2826"/><stop offset="1" stop-color="#1f2826"/></linearGradient>
<linearGradient id="aEd" x1="0" x2="1"><stop offset="0" stop-color="#B99C16" stop-opacity="0"/><stop offset=".22" stop-color="#B99C16"/><stop offset="1" stop-color="#B99C16"/></linearGradient>
<linearGradient id="aBm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c64a" stop-opacity=".9"/><stop offset="1" stop-color="#e3c64a" stop-opacity="0"/></linearGradient>
<linearGradient id="aCar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f5"/><stop offset=".6" stop-color="#c3cbc8"/><stop offset="1" stop-color="#7f8a87"/></linearGradient>
<linearGradient id="aGl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfdbe8"/><stop offset="1" stop-color="#3b5a6c"/></linearGradient>
<linearGradient id="aCab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a45"/><stop offset="1" stop-color="#1a2421"/></linearGradient>
<linearGradient id="aDb" x1="0" x2="1"><stop offset="0" stop-color="#2f5148"/><stop offset=".5" stop-color="#5d9685"/><stop offset="1" stop-color="#2f5148"/></linearGradient>
<radialGradient id="aRim"><stop offset="0" stop-color="#eef1f0"/><stop offset="1" stop-color="#8d9694"/></radialGradient></defs>
<path class="fade" d="M1120 255H312" stroke="var(--track)" stroke-width="8" stroke-linecap="round"/><path id="aLine" d="M1120 255H312" fill="none" stroke="var(--gold-hi)" stroke-width="2.5" stroke-dasharray="10 9" class="fade"/>
<path class="fade" id="aBack" d="M20 194H8V424H1010V348" fill="none" stroke="#7fb5a5" stroke-width="2.5" stroke-dasharray="4 8" stroke-linecap="round" stroke-linejoin="round"/>
<text class="fade" id="aBackT" x="560" y="429" text-anchor="middle" font-size="15" font-weight="700" fill="#7fb5a5" style="paint-order:stroke;stroke:var(--bgs);stroke-width:10px">القرار يعود إلى الطريق</text>
<text class="fade" x="741" y="240" text-anchor="middle" font-size="15" font-weight="700" fill="var(--gold-hi)">البيانات</text>
<g class="pop" id="aFd"><rect x="930" y="300" width="424" height="44" fill="url(#aRd)"/><path d="M930 301H1354" stroke="url(#aEd)" stroke-width="2.5"/><path id="aLn" d="M1010 323H1354" stroke="#f3f1e8" stroke-opacity=".55" stroke-width="2.5" stroke-dasharray="34 26"/>
 <path d="M985 300V196M1045 300V196" stroke="#8a9391" stroke-width="4"/><rect x="950" y="148" width="130" height="50" rx="7" fill="#0c1211" stroke="#8a9391" stroke-width="2"/><text id="vmsI" x="1015" y="180" text-anchor="middle" font-size="20" font-weight="900" fill="#f0b23a" opacity=".3">• • • •</text>
 <path d="M1139 262V240" stroke="#8a9391" stroke-width="3"/><rect x="1129" y="226" width="20" height="14" rx="3" fill="#20282a" stroke="#8a9391" stroke-width="1.3"/><path d="M1122 228a14 14 0 000 12M1116 224a22 22 0 000 20" fill="none" stroke="var(--gold-hi)" stroke-width="2" stroke-linecap="round"/><rect x="1127" y="262" width="24" height="38" rx="3" fill="url(#aCab)" stroke="#8a9391" stroke-width="1.3"/><circle class="gled" cx="1139" cy="272" r="2.6" fill="#5fd08f"/><path d="M1132 282h14M1132 288h14" stroke="#8a9391" stroke-width="1.4"/>
 <path d="M1262 300V160H1216" fill="none" stroke="#8a9391" stroke-width="5" stroke-linejoin="round"/><path d="M1262 190L1240 160" stroke="#8a9391" stroke-width="3"/><rect x="1203" y="160" width="25" height="14" rx="3" fill="#20282a" stroke="#8a9391" stroke-width="1.5"/><circle cx="1209" cy="167" r="3.2" fill="#bfdbe8"/></g>
<path id="aBeam" d="M1215 174L1150 336H1290Z" fill="url(#aBm)" opacity="0"/>
<g id="aCarG"><ellipse cx="60" cy="1" rx="66" ry="4" fill="#000" opacity=".4"/><path d="M0 -12L3 -24Q5 -29 13 -30L34 -33L48 -47Q52 -51 60 -51H90Q98 -51 102 -46L112 -32Q120 -30 120 -23V-12Z" fill="url(#aCar)" stroke="#5f696d" stroke-width="1"/><path d="M40 -35L51 -47H70V-35Z" fill="url(#aGl)"/><path d="M74 -47H90Q95 -47 98 -43L104 -35H74Z" fill="url(#aGl)"/><path d="M72 -34V-14" stroke="#7f8a87" stroke-width="1"/><rect x="1" y="-25" width="6" height="5" rx="1.5" fill="#f6e58a"/><rect x="116" y="-27" width="4" height="5" rx="1" fill="#e0564a"/><rect x="0" y="-15" width="120" height="4" fill="#4c5553"/>
 ${[26, 96].map((x) => `<g transform="translate(${x} -11)"><circle r="11" fill="#0c1211"/><g class="whl"><circle r="6" fill="url(#aRim)"/><path d="M0 -5V5M-5 0H5" stroke="#59625f" stroke-width="1.3"/></g></g>`).join("")}</g>
<g class="pop" id="aGw"><g transform="translate(840 300) scale(1.22) translate(-840 -300)"><path d="M840 205V172" stroke="#8a9391" stroke-width="3"/><circle cx="840" cy="170" r="4" fill="var(--gold-hi)"/><path d="M826 160a20 20 0 0128 0M832 165a11 11 0 0116 0" fill="none" stroke="var(--gold-hi)" stroke-width="2" stroke-linecap="round"/>
 <rect x="798" y="205" width="84" height="95" rx="9" fill="url(#aCab)" stroke="#B99C16" stroke-width="2.2"/>${[0, 1, 2].map((r) => `<rect x="806" y="${214 + r * 28}" width="68" height="20" rx="4" fill="rgba(255,255,255,.07)"/>${[0, 1, 2].map((c) => `<circle class="gled" cx="${814 + c * 9}" cy="${224 + r * 28}" r="2.6" fill="${c == 1 ? "#e3c64a" : "#5fd08f"}"/>`).join("")}<path d="M846 ${224 + r * 28}h22" stroke="#8a9391" stroke-width="3" stroke-dasharray="3 3"/>`).join("")}
 <circle cx="882" cy="298" r="17" fill="#4D7F71" stroke="var(--bgs)" stroke-width="3"/>${AIC("shield", 882, 298, "#fff", 0.8)}</g></g>
<g class="pop" id="aDt"><g transform="translate(640 300) scale(1.22) translate(-640 -300)">${[0, 1, 2].map((i) => `<path d="M640 ${172 + i * 10}l36 12-36 12-36-12z" fill="rgba(227,198,74,${0.1 + i * 0.1})" stroke="var(--gold-hi)" stroke-width="1.6" stroke-linejoin="round"/>`).join("")}
 ${[282, 259, 236].map((y) => `<g class="dcy"><path d="M598 ${y}v14a42 11 0 0084 0v-14" fill="url(#aDb)"/><ellipse cx="640" cy="${y}" rx="42" ry="11" fill="#6aa594" stroke="#e3c64a" stroke-width="1.5"/><circle cx="668" cy="${y + 12}" r="2.4" fill="#e3c64a"/></g>`).join("")}</g></g>
<g class="pop" id="aPl"><g transform="translate(440 300) scale(1.2) translate(-440 -300)">${[
      [-78, -36, "cop"],
      [78, -36, "grid"],
      [-78, 40, "bars"],
      [78, 40, "spark"],
    ]
      .map(
        (t) =>
          `<path d="M440 248L${440 + t[0]} ${248 + t[1]}" stroke="var(--gold-hi)" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="3 4"/><rect x="${440 + t[0] - 18}" y="${248 + t[1] - 18}" width="36" height="36" rx="10" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="1.5"/>${AIC(t[2], 440 + t[0], 248 + t[1], "var(--gold-hi)", 0.8)}`,
      )
      .join("")}
 <circle id="aRing" cx="440" cy="248" r="52" fill="none" stroke="var(--gold-hi)" stroke-width="2.5"/><circle cx="440" cy="248" r="50" fill="#4D7F71" stroke="#e3c64a" stroke-width="4"/>${gisIn(440, 248, 48, "locate")}${gisTx(440, 248, 48)}</g></g>
<g class="pop" id="aSc"><g transform="translate(170 300) scale(1.12) translate(-170 -300)"><path d="M150 280h40l8 20h-56z" fill="#5d6466"/><rect x="118" y="299" width="104" height="7" rx="3" fill="#76777A"/><rect x="36" y="108" width="268" height="174" rx="13" fill="#0b1210" stroke="#8a9391" stroke-width="2.5"/>
 <rect x="46" y="118" width="248" height="154" rx="6" fill="#14231f"/><rect x="46" y="118" width="248" height="19" rx="6" fill="#4D7F71"/><circle cx="284" cy="127.5" r="3" fill="#e3c64a"/><rect x="216" y="124" width="54" height="7" rx="3.5" fill="rgba(255,255,255,.55)"/>
 <rect x="52" y="143" width="140" height="123" rx="6" fill="#1c2f2a"/><path d="M52 236C90 214 110 244 140 212S178 176 192 180" fill="none" stroke="#e3c64a" stroke-width="3"/><path d="M84 143C92 180 112 214 100 266" fill="none" stroke="#7fb5a5" stroke-width="2.2"/><path d="M160 143C150 190 176 226 168 266" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2" stroke-dasharray="4 5"/>
 ${[0, 1, 2].map((i) => `<rect x="198" y="${143 + i * 42}" width="90" height="38" rx="6" fill="rgba(255,255,255,.07)"/><rect x="206" y="${152 + i * 42}" width="${[40, 56, 30][i]}" height="5" rx="2.5" fill="rgba(255,255,255,.4)"/><rect class="kbar" x="206" y="${164 + i * 42}" width="${[64, 46, 72][i]}" height="8" rx="4" fill="${["#e3c64a", "#7fb5a5", "#d98a80"][i]}"/>`).join("")}
 <g id="aAl"><rect x="58" y="149" width="78" height="52" rx="5" fill="#0b1210" stroke="#e3c64a" stroke-width="1.5"/><path d="M62 190h70" stroke="#3a4542" stroke-width="5"/><path d="M84 187l3-7q1-3 5-3h14q4 0 6 3l4 7z" fill="#cfd6d2"/><circle cx="91" cy="188" r="3" fill="#0c1211"/><circle cx="110" cy="188" r="3" fill="#0c1211"/><circle id="aPing" cx="66" cy="157" r="3.5" fill="#ff5a4d"/><rect x="74" y="152" width="44" height="12" rx="6" fill="rgba(0,0,0,.55)"/><text x="96" y="161.500" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">بث مباشر</text><circle cx="140" cy="212" r="5" fill="#8fd6c2" stroke="#fff" stroke-width="1.5"/></g></g></g>
${[
  [1160, "الميدان", "كاميرات · عدادات · لوحات · محطات وزن"],
  [840, "البوابات", "الأجهزة · الخدمات · الخرائط"],
  [640, "البيانات", "النموذج الموحّد · قاعدة مكانية"],
  [440, "المنصة", "الصورة التشغيلية · التحليلات"],
  [170, "شاشة متخذ القرار", "مشغّل · محلل · مهندس · تنفيذي"],
]
  .map(
    (l, i) =>
      `<g class="pop alb" id="aLb${i}"><text x="${l[0]}" y="372" text-anchor="middle" font-size="21" font-weight="900" fill="var(--ink)">${l[1]}</text><text x="${l[0]}" y="396" text-anchor="middle" font-size="14.5" font-weight="600" fill="var(--mute)">${l[2]}</text></g>`,
  )
  .join("")}
<g class="pop"><rect x="14" y="448" width="1326" height="44" rx="12" fill="rgba(168,72,61,.13)" stroke="#A8483D" stroke-width="1.5"/>${AIC("lock", 1312, 470, "#d98a80", 0.85)}<text x="1290" y="476" text-anchor="start" font-size="17" font-weight="900" fill="var(--ink)">الحوكمة والأمن</text>
 ${[
   [1040, "id", "الهوية والصلاحيات"],
   [720, "clip", "سجل التدقيق"],
   [420, "shield", "الأمن السيبراني"],
 ]
   .map(
     (v) =>
       `${AIC(v[1], v[0], 470, "#d98a80", 0.75)}<text x="${v[0] - 18}" y="475.5" text-anchor="start" font-size="15.5" font-weight="700" fill="var(--ink)">${v[2]}</text>`,
   )
   .join("")}</g>
<g id="aPat"><ellipse cx="62" cy="1" rx="68" ry="4" fill="#000" opacity=".4"/><path d="M0 -12V-26Q0 -31 6 -32L30 -35L42 -50Q45 -54 52 -54H76Q82 -54 82 -48V-34H124V-12Z" fill="#f4f6f5" stroke="#5f696d" stroke-width="1"/><path d="M36 -37L46 -50H60V-37Z" fill="#4e738a"/><rect x="64" y="-50" width="14" height="13" rx="2" fill="#4e738a"/><rect x="0" y="-24" width="124" height="6" fill="#4D7F71"/><rect x="0" y="-18" width="124" height="2.500" fill="#B99C16"/><rect x="84" y="-40" width="38" height="6" fill="#aeb7b4"/><rect x="1" y="-30" width="6" height="5" rx="1.5" fill="#f6e58a"/><rect x="0" y="-15" width="124" height="4" fill="#4c5553"/><rect id="aBcn" x="50" y="-61" width="20" height="7" rx="3" fill="#ffb020"/><g id="aPatL"><rect x="2" y="-110" width="120" height="30" rx="15" fill="#7fb5a5" stroke="var(--bgs)" stroke-width="3"/><text x="62" y="-90" text-anchor="middle" font-size="14.5" font-weight="900" fill="#10201c">دورية المقاول</text></g><circle id="aBcG" cx="60" cy="-58" r="16" fill="#ffb020" opacity="0"/>${[26, 98].map((x) => `<g transform="translate(${x} -11)"><circle r="11" fill="#0c1211"/><g class="whl"><circle r="6" fill="url(#aRim)"/><path d="M0 -5V5M-5 0H5" stroke="#59625f" stroke-width="1.3"/></g></g>`).join("")}</g>
<g transform="translate(0 22)"><g id="aCap"><rect x="207" y="0" width="940" height="56" rx="28" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="2"/><circle cx="1117" cy="28" r="19" fill="#e3c64a"/><text id="aCapN" x="1117" y="36" text-anchor="middle" font-size="21" font-weight="900" fill="#1a1a12" style="direction:ltr">1</text><text id="aCapT" x="1084" y="35.500" text-anchor="start" font-size="21.500" font-weight="800" fill="var(--ink)"></text></g>
<g id="aStp">${[0, 1, 2, 3, 4, 5].map((i) => `<g class="astp" data-k="${i}" tabindex="0" role="button" aria-label="الخطوة ${i + 1}"><rect x="${372 - i * 24 - 12}" y="14" width="24" height="28" fill="transparent"/><rect class="asd" x="${372 - i * 24 - 8}" y="25" width="16" height="6" rx="3"/></g>`).join("")}</g></g>
<circle id="aPk" r="7" fill="#e3c64a" opacity="0"/><circle id="aPk2" r="7" fill="#7fb5a5" opacity="0"/></svg>`,
    on: (tl, sc) => {
      gsap.set("#aCarG", {
        x: 1420,
        y: 328,
        opacity: 0,
      });
      gsap.set("#aPat", {
        x: 1420,
        y: 330,
        opacity: 0,
      });
      gsap.set("#aBeam,#aPk,#aPk2,#aAl,#aBcG,#aPatL", {
        opacity: 0,
      });
      const CAP = [
          "الميدان: الكاميرات والعدادات على الطريق تلتقط القراءة",
          "البوابات: كل اتصال من الميدان يمرّ عبر مسار واحد مضبوط ومراقَب",
          "البيانات: تُحفظ في النموذج الموحّد… مصدر واحد للمعلومة",
          "المنصة: تتحوّل إلى خريطة حيّة ولوحات وتحليلات",
          "شاشة متخذ القرار: كل فئة ترى لوحتها",
          "القرار يعود إلى الطريق: توجيه وتنسيق، ثم تنفيذ ميداني",
        ],
        G = ["#aFd", "#aGw", "#aDt", "#aPl", "#aSc"],
        dots = $$(".astp", sc);
      const focus = (k, d = 0.35) => {
        G.forEach((q, i) => {
          const on = k < 0 || i == k || (k == 5 && (i == 0 || i == 4));
          gsap.to([q, "#aLb" + i], {
            opacity: on ? 1 : 0.26,
            duration: still ? 0 : d,
            overwrite: "auto",
          });
        });
        gsap.to("#aBack,#aBackT", {
          opacity: k < 0 || k == 5 ? 1 : 0.25,
          duration: still ? 0 : d,
          overwrite: "auto",
        });
        dots.forEach((x, i) => x.classList.toggle("on", i == k));
        if (k >= 0) {
          $("#aCapT").textContent = CAP[k];
          $("#aCapN").textContent = k + 1;
          gsap.fromTo(
            "#aCap",
            {
              opacity: 0,
              y: -8,
            },
            {
              opacity: 1,
              y: 0,
              duration: still ? 0 : 0.35,
              overwrite: "auto",
            },
          );
        } else
          gsap.to("#aCap", {
            opacity: 0,
            duration: still ? 0 : 0.3,
            overwrite: "auto",
          });
      };
      gsap.set("#aCap", {
        opacity: 0,
      });
      dots.forEach((x) => x.classList.remove("on"));
      if (still) {
        gsap.set("#aAl", {
          opacity: 1,
        });
        gsap.set("#aCarG", {
          x: 1170,
          opacity: 1,
        });
        gsap.set("#aPat", {
          x: 1150,
          opacity: 1,
        });
        gsap.set("#aPatL", {
          opacity: 1,
        });
        return;
      }
      const ride = (m, dot, path, f, t, at, d) => {
        const p = $(path),
          L = p.getTotalLength(),
          o = {
            v: f,
          };
        m.set(
          dot,
          {
            opacity: 1,
          },
          at,
        ).fromTo(
          o,
          {
            v: f,
          },
          {
            v: t,
            duration: d,
            ease: "power1.inOut",
            onUpdate() {
              const q = p.getPointAtLength(o.v * L);
              $(dot).setAttribute("cx", q.x);
              $(dot).setAttribute("cy", q.y);
            },
          },
          at,
        );
      };
      const hit = (m, q, at) =>
        m.fromTo(
          q,
          {
            scale: 1,
          },
          {
            scale: 1.12,
            transformOrigin: "50% 50%",
            duration: 0.16,
            yoyo: true,
            repeat: 1,
            ease: "power1.out",
          },
          at,
        );
      const m = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.6,
          delay: 2.3,
        }),
        T = [0, 3.2, 5.9, 8.6, 11.3, 14.2],
        st = (k) => m.addLabel("s" + k, T[k]).call(focus, [k], T[k]);
      st(0);
      m.set(
        "#aCarG",
        {
          x: 1420,
          opacity: 0,
        },
        0,
      )
        .to(
          "#aCarG",
          {
            opacity: 1,
            duration: 0.3,
          },
          0.2,
        )
        .set(
          "#aPat",
          {
            x: 1420,
            opacity: 0,
          },
          0,
        )
        .set(
          "#aAl,#aPatL,#aPk,#aPk2",
          {
            opacity: 0,
          },
          0,
        )
        .to(
          "#aCarG",
          {
            x: 1040,
            duration: 2.6,
            ease: "none",
          },
          0.2,
        )
        .to(
          "#aCarG",
          {
            x: 930,
            opacity: 0,
            duration: 0.75,
            ease: "none",
          },
          2.8,
        )
        .to(
          "#aBeam",
          {
            opacity: 0.6,
            duration: 0.15,
          },
          0.9,
        )
        .to(
          "#aBeam",
          {
            opacity: 0.2,
            duration: 0.12,
            yoyo: true,
            repeat: 5,
          },
          1.05,
        )
        .to(
          "#aBeam",
          {
            opacity: 0,
            duration: 0.25,
          },
          1.8,
        );
      st(1);
      ride(m, "#aPk", "#aLine", 0, 0.31, T[1] + 0.2, 0.9);
      hit(m, "#aGw", T[1] + 1.1);
      st(2);
      ride(m, "#aPk", "#aLine", 0.31, 0.56, T[2] + 0.2, 0.8);
      hit(m, $$(".dcy", sc), T[2] + 1);
      st(3);
      ride(m, "#aPk", "#aLine", 0.56, 0.8, T[3] + 0.2, 0.8);
      hit(m, "#aPl", T[3] + 1);
      st(4);
      ride(m, "#aPk", "#aLine", 0.8, 1, T[4] + 0.2, 0.7);
      m.set(
        "#aPk",
        {
          opacity: 0,
        },
        T[4] + 0.9,
      )
        .to(
          "#aAl",
          {
            opacity: 1,
            duration: 0.25,
          },
          T[4] + 0.9,
        )
        .fromTo(
          ".kbar",
          {
            scaleX: 0.5,
            transformOrigin: "0% 50%",
          },
          {
            scaleX: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: "back.out(2)",
          },
          T[4] + 0.9,
        );
      st(5);
      ride(m, "#aPk2", "#aBack", 0, 1, T[5] + 0.3, 1.9);
      m.set(
        "#aPk2",
        {
          opacity: 0,
        },
        T[5] + 2.2,
      )
        .fromTo(
          "#aPat",
          {
            x: 1420,
          },
          {
            x: 1150,
            duration: 1.8,
            ease: "power2.out",
          },
          T[5] + 1.6,
        )
        .to(
          "#aPat",
          {
            opacity: 1,
            duration: 0.35,
          },
          T[5] + 1.6,
        )
        .fromTo(
          "#aPatL",
          {
            opacity: 0,
            y: 8,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "back.out(2)",
          },
          T[5] + 3.3,
        )
        .to(
          "#aBcG",
          {
            opacity: 0.55,
            duration: 0.18,
            yoyo: true,
            repeat: 9,
          },
          T[5] + 3.3,
        )
        .to(
          "#aBcn",
          {
            opacity: 0.3,
            duration: 0.18,
            yoyo: true,
            repeat: 9,
          },
          T[5] + 3.3,
        )
        .call(focus, [-1], T[5] + 5.4)
        .to(
          "#aPat",
          {
            opacity: 0,
            duration: 0.4,
          },
          T[5] + 6.6,
        )
        .set(
          "#aAl",
          {
            opacity: 0,
          },
          T[5] + 7,
        );
      deck.loops.push(m);
      sc._m = m;
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        const jump = (k) => {
            const mm = sc._m;
            if (mm) {
              mm.play("s" + k);
            }
          },
          g = $("#arch", sc);
        g.addEventListener("click", (e) => {
          const d = e.target.closest(".astp");
          if (d) {
            jump(+d.dataset.k);
            return;
          }
          const i = [...G, ".alb"].length && G.findIndex((q) => e.target.closest(q));
          if (i >= 0) {
            jump(i);
            return;
          }
          const l = e.target.closest(".alb");
          if (l) jump(+l.id.slice(3));
        });
        g.addEventListener("keydown", (e) => {
          const d = e.target.closest(".astp");
          if (d && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            jump(+d.dataset.k);
          }
        });
      }
      deck.loop($$(".whl", sc), {
        rotation: -360,
        transformOrigin: "50% 50%",
        duration: 0.5,
        ease: "none",
        repeat: -1,
      });
      deck.loop("#aLine", {
        strokeDashoffset: 38,
        duration: 1.2,
        ease: "none",
        repeat: -1,
      });
      deck.loop($$(".gled", sc), {
        opacity: 0.25,
        duration: 0.45,
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.11,
          from: "random",
        },
      });
      gsap.set("#aRing", {
        scale: 1,
        opacity: 0.8,
        transformOrigin: "50% 50%",
      });
      deck.loop("#aRing", {
        scale: 1.45,
        opacity: 0,
        duration: 2,
        ease: "power1.out",
        repeat: -1,
      });
      deck.loop("#aPing", {
        opacity: 0.2,
        duration: 0.6,
        yoyo: true,
        repeat: -1,
      });
    },
  };
});
