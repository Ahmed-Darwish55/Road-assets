// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «road-coding» — ترميز الطرق… مستوحى من الكود السعودي
 * Reads from the project JSON: codeSegments
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, ic, still } = deck;
  const { codeSegments } = deck.data;
  /* 14 identity + code */
  return {
    html: `<div class="cdw">
 <svg id="cds" viewBox="0 0 1354 300" style="width:100%;height:300px;display:block;overflow:visible" aria-hidden="true">
 <defs><linearGradient id="cdA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3532"/><stop offset="1" stop-color="#141b19"/></linearGradient></defs>
 <rect x="0" y="210" width="1354" height="82" fill="url(#cdA)"/><path d="M0 211H1354" stroke="#B99C16" stroke-width="2.5"/><path d="M0 236H1354M0 263H1354" stroke="#f3f1e8" stroke-opacity=".45" stroke-width="2.5" stroke-dasharray="40 30"/><path d="M0 290H1354" stroke="#f3f1e8" stroke-opacity="0.5" stroke-width="2"/>
 <g class="cdx" id="cd3"><rect x="0" y="238" width="1354" height="23" fill="#e3c64a" fill-opacity=".2"/><rect x="24" y="237" width="92" height="25" rx="12.5" fill="#e3c64a"/><text x="70" y="255.500" text-anchor="middle" font-size="16" font-weight="900" fill="#1a1a12" style="direction:ltr">CL02</text></g>
 <g class="cdx" id="cd5"><path d="M700 249.500H590M610 238l-22 11.500 22 11.500" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>
 <g class="cdx" id="cd0"><rect x="1164" y="8" width="176" height="46" rx="23" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="2"/>${AIC("map", 1312, 31, "var(--gold-hi)", 0.95)}<text x="1290" y="38" text-anchor="start" font-size="18" font-weight="900" fill="var(--ink)">المنطقة 01</text></g>
 <g class="cdx" id="cd1"><path d="M1296 210V150" stroke="#8a9391" stroke-width="4"/><rect x="1262" y="94" width="68" height="58" rx="10" fill="#4E738A" stroke="#fff" stroke-width="3"/><text x="1296" y="134" text-anchor="middle" font-size="30" font-weight="900" fill="#fff" style="direction:ltr">57</text></g>
 <g class="cdx" id="cd2"><path d="M1150 210V170" stroke="#8a9391" stroke-width="4"/><rect x="1122" y="128" width="56" height="44" rx="7" fill="#35594f" stroke="#e3c64a" stroke-width="2.5"/><text x="1150" y="158" text-anchor="middle" font-size="22" font-weight="900" fill="#fff" style="direction:ltr">35</text><circle cx="1150" cy="211" r="7" fill="#e3c64a" stroke="var(--bgs)" stroke-width="3"/><text x="1150" y="118" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--mute)">نقطة المعايرة</text></g>
 <g class="cdx" id="cd4"><path d="M1140 190H392" stroke="var(--gold-hi)" stroke-width="3"/><path d="M1140 180V200M392 180V200${[...Array(11)].map((_, i) => `M${1072 - i * 62} 185V195`).join("")}" stroke="var(--gold-hi)" stroke-width="2.5" stroke-linecap="round"/><rect x="690" y="170" width="152" height="40" rx="20" fill="#e3c64a"/><text x="766" y="197" text-anchor="middle" font-size="20" font-weight="900" fill="#1a1a12">1,195 م</text></g>
 <g class="cdx" id="cd6"><path d="M380 210V100" stroke="#8a9391" stroke-width="6"/><circle cx="380" cy="66" r="40" fill="#f3f1e8"/></g>
 <g class="cdx" id="cd7"><circle cx="380" cy="66" r="35" fill="none" stroke="#c0392b" stroke-width="9"/><text x="380" y="78" text-anchor="middle" font-size="32" font-weight="900" fill="#1a1a12" style="direction:ltr">80</text></g>
 <g class="cdx" id="cd8"><rect x="392" y="150" width="58" height="26" rx="5" fill="#dfe5e7" stroke="#5f696d" stroke-width="1.5"/><text x="421" y="169" text-anchor="middle" font-size="15.5" font-weight="900" fill="#1a1a12" style="direction:ltr">001</text></g>
 <g id="cdid"><rect x="352" y="116" width="24" height="26" rx="4" fill="#e3c64a" stroke="#8a7308" stroke-width="1.5"/><circle cx="364" cy="122" r="2" fill="#8a7308"/><path d="M350 129H318" stroke="var(--gold-hi)" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>${AIC("id", 298, 122, "var(--gold-hi)", 1)}<text x="278" y="118" text-anchor="start" font-size="21" font-weight="900" fill="var(--ink)">الهوية الدائمة للأصل</text><text x="278" y="143" text-anchor="start" font-size="15.5" font-weight="600" fill="var(--mute)">تصدر مرة واحدة · لا تتغير ولا يُعاد استخدامها</text></g></svg>
 <div class="cdcap">${ic("pin")}<b>رمز الموقع</b><div class="segsay" id="segsay"></div></div>
 <div class="plate"><div class="code pl-in pop">${codeSegments.map((s, i) => `<button class="seg" data-i="${i}" aria-pressed="${i == 4}"><b>${s[0]}</b><i>${s[1]}</i></button>`).join("")}</div><div class="pl-gr" data-in><span style="flex:6;--k:var(--gold-hi)">أين يقع؟</span><span style="flex:2;--k:#7fa6bf">ما هو؟</span><span style="flex:1;--k:#7fb5a5">أيّ واحد؟</span></div></div>
 <div class="cdres"><span class="cdrl">${ic("checkC")}الناتج</span><code id="cdres">${codeSegments.map((x, i) => `${i ? "<u>-</u>" : ""}<b data-i="${i}" style="--k:${i < 6 ? "var(--gold-hi)" : i < 8 ? "#7fa6bf" : "#7fb5a5"}">${x[0]}</b>`).join("")}</code><span class="cdnote" data-in>مستوحى من كود الطرق السعودي · يتغيّر إذا أُعيد ترقيم الطريق، ويُحفظ تاريخه</span></div></div>`,
    on: (tl, sc) => {
      const xs = $$(".cdx", sc);
      const say = (i) => {
        $$(".seg", sc).forEach((x, k) => x.setAttribute("aria-pressed", k == i));
        $$("#cdres b", sc).forEach((x, k) => x.classList.toggle("on", k == i));
        $("#segsay").innerHTML = `<em>${codeSegments[i][0]}</em>${codeSegments[i][2]}`;
        xs.forEach((x) => {
          const on = x.id === "cd" + i;
          gsap.to(x, {
            opacity: on ? 1 : 0.42,
            duration: still ? 0 : 0.3,
          });
          if (on && !still)
            gsap.fromTo(
              x,
              {
                scale: 1,
              },
              {
                scale: 1.08,
                transformOrigin: "50% 50%",
                duration: 0.22,
                yoyo: true,
                repeat: 1,
                ease: "power1.out",
              },
            );
        });
      };
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $(".code", sc).addEventListener("click", (e) => {
          const b = e.target.closest(".seg");
          if (b) {
            say(+b.dataset.i);
            still ||
              gsap.from("#segsay", {
                y: 10,
                opacity: 0,
                duration: 0.3,
              });
          }
        });
      }
      gsap.set(xs, {
        opacity: 1,
      });
      tl.from(
        xs,
        {
          opacity: 0,
          y: -16,
          duration: 0.45,
          stagger: 0.1,
          ease: "back.out(1.8)",
        },
        0.5,
      ).from(
        "#cdid",
        {
          opacity: 0,
          x: 20,
          duration: 0.5,
        },
        1.5,
      );
      codeSegments.forEach((s, i) => tl.add(() => say(i), 2.2 + i * 0.85));
      tl.add(() => say(4), 2.2 + 9 * 0.85 + 0.3);
      if (still) say(4);
      if (!still) {
        const rb = $$("#cdres b", sc),
          ru = $$("#cdres u", sc);
        gsap.set([...rb, ...ru], {
          opacity: 0,
        });
        tl.from(
          ".cdres .cdrl",
          {
            opacity: 0,
            x: 16,
            duration: 0.4,
          },
          2,
        );
        rb.forEach((x, i) => {
          tl.fromTo(
            x,
            {
              opacity: 0,
              y: -14,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              ease: "back.out(2)",
            },
            2.3 + i * 0.85,
          );
          if (i)
            tl.to(
              ru[i - 1],
              {
                opacity: 1,
                duration: 0.2,
              },
              2.3 + i * 0.85,
            );
        });
        tl.fromTo(
          "#cdres",
          {
            scale: 1,
          },
          {
            scale: 1.07,
            transformOrigin: "50% 50%",
            duration: 0.28,
            yoyo: true,
            repeat: 1,
            ease: "power1.out",
          },
          2.2 + 9 * 0.85 + 0.3,
        );
      }
    },
  };
});
