// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «road-lifecycle» — دورة حياة الطريق كاملة… والجزء الخاص بنا
 * Reads from the project JSON: assetLifecycle (the six status names, one per stage)
 * Everything else here — the gate events, the operating domains, the overview caption —
 * is lettering inside the engineering plan, so it stays in this file.
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, ic, still } = deck;
  const { assetLifecycle } = deck.data;
  /* road lifecycle: a camera follows one road through its six statuses (and the event that moves it from each to the next), one stage at a time,
   then pulls back to show the whole road with only our stage lit. Drawn as an engineering plan, not as pictures. */
  const RLP = [
    [2708, 0],
    [1354, 0],
    [0, 0],
    [0, 520],
    [1354, 520],
    [2708, 520],
  ];
  const RLEN = ["PROPOSED", "DESIGNED", "UNDER CONSTRUCTION", "DELIVERED", "OPERATIONAL", "REMOVED"];
  const RLGATE = [
    ["اعتماد التصميم", 2868, 330, 0],
    ["بدء التنفيذ", 1514, 330, 0],
    ["استلام الأصل", 215, 590, 1],
    ["التشغيل / الافتتاح", 1194, 850, 0],
    ["الإزالة من الموقع", 2548, 850, 0],
  ];
  const RLD = "M4062 330H500C120 330 120 850 500 850H4062";
  const RLCLIP = [
    [2708, 0, 1354, 520],
    [1354, 0, 1354, 520],
    [0, 0, 1354, 590],
    [0, 590, 1354, 450],
    [1354, 520, 1354, 520],
    [2708, 520, 1354, 520],
  ];
  const rlHead = (i) => {
    const [px, py] = RLP[i];
    return `<g class="rlh"><text x="${px + 1306}" y="${py + 142}" font-size="158" font-weight="900" fill="none" stroke="#e3c64a" stroke-width="2" stroke-opacity=".5" text-anchor="end" style="direction:ltr">0${i + 1}</text>
 <text x="${px + 1076}" y="${py + 92}" font-size="60" font-weight="900" fill="var(--ink)">${assetLifecycle[i]}</text><text x="${px + 1076}" y="${py + 130}" font-size="18" font-weight="700" fill="var(--gold-hi)" text-anchor="end" letter-spacing="4" style="direction:ltr">${RLEN[i]}</text></g>`;
  };
  return {
    html: `<div class="rl2"><svg id="rl2" viewBox="0 0 1354 520" style="width:100%;height:100%;display:block">
 <defs>${RLCLIP.map((c, i) => `<clipPath id="rlc${i}"><rect x="${c[0]}" y="${c[1]}" width="${c[2]}" height="${c[3]}"/></clipPath>`).join("")}
  <clipPath id="rlPave"><rect id="rlPaveR" x="1354" y="0" width="0" height="590"/></clipPath>
  <pattern id="rlHat" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="rgba(227,198,74,.07)"/><path d="M0 0V12" stroke="var(--mute)" stroke-width="2"/></pattern>
  <filter id="rlBlur" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="5"/></filter>
  <radialGradient id="rlSpot"><stop offset="0" stop-color="#e3c64a" stop-opacity=".2"/><stop offset="1" stop-color="#e3c64a" stop-opacity="0"/></radialGradient></defs>
 <g id="rlW">
  <!-- 1 proposed: only a corridor on the terrain, and the points surveyed along it -->
  <g class="rlst" data-i="0"><g class="rlx">
   ${[
     [150, -60],
     [205, 40],
     [430, -30],
     [470, 50],
   ]
     .map(
       (c) =>
         `<path class="rld" d="M2708 ${c[0]}c220 ${c[1]} 440 ${-c[1]} 680 ${c[1] * 0.4}s460 ${-c[1]} 674 ${c[1] * 0.6}" fill="none" stroke="var(--ink)" stroke-opacity="0.3" stroke-width="1.5"/>`,
     )
     .join("")}
   <path class="rld" d="M4062 270H2708M4062 390H2708" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="14 10" fill="none"/>
   <path class="rld" d="M4062 330H2708" stroke="#e3c64a" stroke-width="2.5" stroke-dasharray="2 13" stroke-linecap="round" fill="none"/>
   ${[3890, 3600, 3310, 3020].map((x) => `<g class="rlpt"><circle cx="${x}" cy="330" r="13" fill="none" stroke="#e3c64a" stroke-width="2"/><path d="M${x - 22} 330h44M${x} 308v44" stroke="#e3c64a" stroke-width="1.6"/><circle cx="${x}" cy="330" r="3" fill="#e3c64a"/></g>`).join("")}</g>${rlHead(0)}</g>
  <!-- 2 designed: the same corridor, now a drawing with edges, centre line, stations and dimensions -->
  <g class="rlst" data-i="1"><g class="rlx">
   <rect x="1354" y="295" width="1354" height="70" fill="rgba(227,198,74,.06)"/>
   <path class="rld" d="M2708 295H1354M2708 365H1354" stroke="var(--ink)" stroke-opacity=".75" stroke-width="2" fill="none"/>
   <path class="rld" d="M2708 330H1354" stroke="#e3c64a" stroke-width="1.8" stroke-dasharray="26 7 4 7" fill="none"/>
   <path class="rld" d="M${Array.from(
     {
       length: 15,
     },
     (_, k) => `${2660 - k * 90} 365v14`,
   ).join("M")}" stroke="var(--ink)" stroke-opacity=".6" stroke-width="1.6" fill="none"/>
   <path class="rld" d="M2620 236H1442M2620 224v24M1442 224v24M2600 229l20 7-20 7M1462 229l-20 7 20 7" stroke="var(--gold-hi)" stroke-width="1.6" fill="none" stroke-linejoin="round"/>
   <path class="rld" d="M2030 260v-24M2030 400v36" stroke="var(--mute)" stroke-width="1.4" stroke-dasharray="4 5" fill="none"/>
   <g class="rld2"><path d="M1470 470h330l-34-34h-262z" fill="rgba(227,198,74,.08)" stroke="var(--ink)" stroke-opacity=".7" stroke-width="1.8" stroke-linejoin="round"/><path d="M1487 453h296M1504 436h262" stroke="var(--ink)" stroke-opacity=".45" stroke-width="1.3"/><path d="M1635 428v-18M1635 470v14" stroke="#e3c64a" stroke-width="1.5" stroke-dasharray="3 4"/></g></g>${rlHead(1)}</g>
  <!-- 3 under construction: earthworks, and the pavement advancing over them -->
  <g class="rlst" data-i="2"><g class="rlx">
   <g clip-path="url(#rlc2)"><path d="${RLD}" fill="none" stroke="url(#rlHat)" stroke-width="70"/></g>
   <path class="rld" d="M1354 293H500M1354 367H500" stroke="var(--mute)" stroke-width="1.8" stroke-dasharray="10 8" fill="none"/>
   <g clip-path="url(#rlPave)"><rect x="500" y="292" width="854" height="76" fill="#B99C16"/><rect x="500" y="295" width="854" height="70" fill="#1b2421"/></g>
   <path id="rlFront" d="M1354 286v88" stroke="#f0d968" stroke-width="4" stroke-linecap="round"/>
   ${[1260, 1100, 940, 780, 620].map((x) => `<path class="rlpt" d="M${x} 278l7 12h-14zM${x} 382l7-12h-14z" fill="var(--gold-hi)"/>`).join("")}</g>${rlHead(2)}</g>
  <!-- 4 delivered: complete, marked and accepted -->
  <g class="rlst" data-i="3"><g class="rlx">
   <g clip-path="url(#rlc3)"><path d="${RLD}" fill="none" stroke="#B99C16" stroke-width="76"/><path d="${RLD}" fill="none" stroke="#1b2421" stroke-width="70"/><path id="rlMark" d="${RLD}" fill="none" stroke="#f3f1e8" stroke-opacity=".8" stroke-width="3" stroke-dasharray="26 22"/></g>
   <g id="rlSeal" transform="translate(300 250)"><circle r="62" fill="none" stroke="#e3c64a" stroke-width="2" stroke-dasharray="3 7"/><circle class="rld" r="50" fill="rgba(227,198,74,.08)" stroke="#e3c64a" stroke-width="3"/><path class="rld" d="M-22 2l15 16 30-34" fill="none" stroke="#f0d968" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></g>${rlHead(3)}</g>
  <!-- 5 operational: ours. Traffic on it, readings rising from it, the three operating domains above it -->
  <g class="rlst on" data-i="4"><g class="rlx">
   <ellipse cx="2031" cy="850" rx="640" ry="230" fill="url(#rlSpot)"/>
   <rect x="1354" y="812" width="1354" height="76" fill="#B99C16"/><rect x="1354" y="815" width="1354" height="70" fill="#1b2421"/><path id="rlLane5" d="M1354 850H2708" stroke="#f3f1e8" stroke-opacity=".7" stroke-width="3" stroke-dasharray="26 22"/>
   <g id="rlFlow"><path d="M1354 832H2708" stroke="#f0d968" stroke-width="7" stroke-linecap="round" stroke-dasharray="90 360" filter="url(#rlBlur)" class="rlf1"/><path d="M1354 832H2708" stroke="#fff6cf" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="90 360" class="rlf1"/>
    <path d="M1354 868H2708" stroke="#7fb5a5" stroke-width="7" stroke-linecap="round" stroke-dasharray="70 300" filter="url(#rlBlur)" class="rlf2"/><path d="M1354 868H2708" stroke="#dff3ec" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="70 300" class="rlf2"/></g>
   ${[
     ["السلامة", 2420],
     ["الصيانة", 2031],
     ["المسح والتقييم", 1642],
   ]
     .map(
       (
         d,
         k,
       ) => `<g class="rldom"><path class="rld" d="M${d[1]} 812V756" stroke="#e3c64a" stroke-width="2" stroke-dasharray="3 6" fill="none"/><circle class="rlring" cx="${d[1]}" cy="850" r="13" fill="none" stroke="#f0d968" stroke-width="2.5"/><circle cx="${d[1]}" cy="850" r="5" fill="#f0d968"/>
    <rect x="${d[1] - 112}" y="706" width="224" height="50" rx="25" fill="#35594f" stroke="#e3c64a" stroke-width="2.2"/><text x="${d[1]}" y="739" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">${d[0]}</text>
    <circle class="rlup" r="5" fill="#f0d968" data-x="${d[1]}"/></g>`,
     )
     .join("")}
   <g class="rlhubg"><path class="rld" d="M2420 706V680H1642V706M2031 706V680M1912 680V628" fill="none" stroke="#e3c64a" stroke-width="2" stroke-dasharray="3 6"/><rect x="1794" y="576" width="236" height="52" rx="26" fill="#4D7F71" stroke="#B99C16" stroke-width="3"/><text x="1912" y="610" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">المنصة <tspan fill="#f0d968">الموحّدة</tspan></text></g>
   ${["الحالة", "العيوب", "الفحص", "الحوادث", "أوامر العمل"]
     .map((c, k) => {
       const x = 2530 - k * 250;
       return `<g class="rlchip"><path d="M${x} 888v26" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="3 4"/><rect x="${x - 82}" y="914" width="164" height="42" rx="21" fill="var(--bgs)" stroke="var(--gold-hi)" stroke-width="1.6"/><text x="${x}" y="941" text-anchor="middle" font-size="19" font-weight="700" fill="var(--ink)">${c}</text></g>`;
     })
     .join("")}</g>${rlHead(4)}</g>
  <!-- 6 removed, and after it retired -->
  <g class="rlst" data-i="5"><g class="rlx">
   ${Array.from(
     {
       length: 9,
     },
     (_, k) => {
       const x = 2708 + k * 118,
         w = Math.max(30, 104 - k * 9);
       return `<g class="rlblk" opacity="${(1 - k * 0.1).toFixed(2)}"><rect x="${x}" y="812" width="${w}" height="76" fill="#B99C16"/><rect x="${x}" y="815" width="${w}" height="70" fill="#1b2421"/></g>`;
     },
   ).join("")}
   <path class="rld" d="M2708 815H3900M2708 885H3900" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="12 9" fill="none"/>
   <g id="rlEnd"><circle cx="3940" cy="850" r="34" fill="var(--bgs)" stroke="var(--mute)" stroke-width="2.5"/><path d="M3926 836l28 28M3954 836l-28 28" stroke="var(--mute)" stroke-width="3" stroke-linecap="round"/><text x="3940" y="928" text-anchor="middle" font-size="24" font-weight="800" fill="var(--mute)">مُتقاعد</text></g></g>${rlHead(5)}</g>
  <!-- the event that moves the road from one status to the next -->
  ${RLGATE.map((g, i) => (g[3] ? `<g class="rlgate"><path d="M${g[1] - 56} ${g[2]}h112" stroke="#e3c64a" stroke-width="3"/><path d="M${g[1]} ${g[2] - 9}l9 9-9 9-9-9z" fill="#e3c64a"/><rect x="${g[1] + 78}" y="${g[2] - 23}" width="186" height="46" rx="23" fill="var(--bgs)" stroke="#e3c64a" stroke-width="2"/><text x="${g[1] + 171}" y="${g[2] + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="var(--gold-hi)">${g[0]}</text></g>` : `<g class="rlgate"><path d="M${g[1]} ${g[2] - 64}v128" stroke="#e3c64a" stroke-width="3"/><path d="M${g[1]} ${g[2] - 9}l9 9-9 9-9-9z" fill="#e3c64a"/><rect x="${g[1] - 112}" y="${g[2] - 112}" width="224" height="46" rx="23" fill="var(--bgs)" stroke="#e3c64a" stroke-width="2"/><text x="${g[1]}" y="${g[2] - 82}" text-anchor="middle" font-size="20" font-weight="800" fill="var(--gold-hi)">${g[0]}</text></g>`)).join("")}
  <rect id="rlOur" x="1362" y="528" width="1338" height="504" rx="34" fill="none" stroke="#e3c64a" stroke-width="9"/>
 </g>
 <!-- shown once the camera has pulled back -->
 <g id="rlOv"><rect x="542" y="208" width="270" height="44" rx="22" fill="#e3c64a"/><text x="677" y="238" text-anchor="middle" font-size="21" font-weight="900" fill="#1a1a12">مركز التحكم الرئيسي</text><text x="677" y="476" text-anchor="middle" font-size="30" font-weight="900" fill="var(--ink)">التشغيل والصيانة</text></g>
</svg>
<div class="rlnav" role="group" aria-label="مراحل دورة الحياة">${assetLifecycle.map((n, i) => `<button data-i="${i}">${i + 1}</button>`).join("")}<button data-i="6" class="all">${ic("grid", "currentColor", 1.9)}</button></div></div>`,
    on: (tl, sc) => {
      const W = $("#rlW", sc),
        st = $$(".rlst", sc),
        gates = $$(".rlgate", sc),
        nav = $$(".rlnav button", sc),
        S = 1354 / 4062;
      const cam = (i) =>
        i > 5
          ? {
              x: 0,
              y: (520 - 1040 * S) / 2,
              scale: S,
            }
          : {
              x: -RLP[i][0],
              y: -RLP[i][1],
              scale: 1,
            };
      const mark = (i) => nav.forEach((b, k) => b.classList.toggle("on", k == i));
      const dim = (on) => {
        st.forEach((g, k) =>
          gsap.to(g, {
            opacity: on && k != 4 ? 0.42 : 1,
            duration: still ? 0 : 0.6,
          }),
        );
        gsap.to(gates, {
          opacity: on ? 0.4 : 1,
          duration: still ? 0 : 0.6,
        });
      };
      gsap.set(W, {
        svgOrigin: "0 0",
      });
      gsap.set("#rlOv,#rlOur", {
        opacity: 0,
      });
      if (still) {
        gsap.set(W, cam(6));
        gsap.set("#rlPaveR", {
          attr: {
            x: 500,
            width: 854,
          },
        });
        gsap.set("#rlFront", {
          opacity: 0,
        });
        dim(true);
        gsap.set("#rlOv,#rlOur", {
          opacity: 1,
        });
        mark(6);
        return;
      }
      /* everything starts undrawn; each stage draws itself when the camera reaches it */
      const draw = $$(".rld", sc);
      draw.forEach((p) => {
        const L = p.getTotalLength ? p.getTotalLength() : 300;
        p._L = L;
        p._da = p.getAttribute("stroke-dasharray");
      });
      const hide = () => {
        st.forEach((g) => {
          gsap.set($$(".rlh>*,.rlpt,.rld2,.rldom,.rlchip,.rlblk,.rlhubg,#rlEnd,#rlSeal", g), {
            opacity: 0,
          });
        });
        gsap.set(gates, {
          opacity: 0,
          scale: 0.6,
          transformOrigin: "50% 50%",
        });
        gsap.set("#rlPaveR", {
          attr: {
            x: 1354,
            width: 0,
          },
        });
        gsap.set("#rlFront", {
          x: 0,
          opacity: 0,
        });
        gsap.set("#rlMark,#rlFlow,#rlLane5", {
          opacity: 0,
        });
      };
      const reveal = (i, t) => {
        const g = st[i],
          m = gsap.timeline();
        m.fromTo(
          $$(".rlh>*", g),
          {
            opacity: 0,
            y: 26,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
          },
          0,
        );
        $$(".rld", g).forEach((p, k) => {
          if (p._da && p._da != "1 0")
            m.fromTo(
              p,
              {
                opacity: 0,
              },
              {
                opacity: p.getAttribute("opacity") === "0" ? 0 : 1,
                duration: 0.8,
              },
              0.25 + k * 0.08,
            );
          else
            m.fromTo(
              p,
              {
                strokeDasharray: p._L,
                strokeDashoffset: p._L,
              },
              {
                strokeDashoffset: 0,
                duration: 1.1,
                ease: "power2.inOut",
              },
              0.25 + k * 0.08,
            );
        });
        m.to(
          $$(".rlpt,.rld2", g),
          {
            opacity: 1,
            duration: 0.4,
            stagger: 0.12,
          },
          0.7,
        );
        if (i == 2)
          m.set(
            "#rlFront",
            {
              opacity: 1,
            },
            0.6,
          )
            .to(
              "#rlPaveR",
              {
                attr: {
                  x: 560,
                  width: 794,
                },
                duration: 2.2,
                ease: "power1.inOut",
              },
              0.6,
            )
            .to(
              "#rlFront",
              {
                x: -794,
                duration: 2.2,
                ease: "power1.inOut",
              },
              0.6,
            );
        if (i == 3)
          m.to(
            "#rlMark",
            {
              opacity: 1,
              duration: 0.6,
            },
            0.3,
          ).fromTo(
            "#rlSeal",
            {
              opacity: 0,
              scale: 1.8,
              rotation: -30,
              transformOrigin: "50% 50%",
            },
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.7,
              ease: "back.out(1.8)",
            },
            1.1,
          );
        if (i == 4)
          m.to(
            "#rlLane5,#rlFlow",
            {
              opacity: 1,
              duration: 0.6,
            },
            0.2,
          )
            .to(
              $$(".rldom", g),
              {
                opacity: 1,
                duration: 0.5,
                stagger: 0.25,
              },
              0.8,
            )
            .to(
              $$(".rlchip", g),
              {
                opacity: 1,
                y: 0,
                duration: 0.4,
                stagger: 0.12,
              },
              1.7,
            )
            .to(
              $$(".rlhubg", g),
              {
                opacity: 1,
                duration: 0.6,
              },
              2.6,
            );
        if (i == 5)
          m.to(
            $$(".rlblk", g),
            {
              opacity: (k) => 1 - k * 0.1,
              duration: 0.35,
              stagger: 0.09,
            },
            0.2,
          ).to(
            "#rlEnd",
            {
              opacity: 1,
              duration: 0.5,
            },
            1.6,
          );
        return m;
      };
      hide();
      mark(0);
      const m = gsap.timeline({
          paused: true,
        }),
        HOLD = [2.8, 3, 3.6, 3, 6.4, 3];
      let t = 0;
      assetLifecycle.forEach((n, i) => {
        m.addLabel("s" + i, t);
        m.add(() => mark(i), t);
        if (i)
          (m.to(
            W,
            {
              ...cam(i),
              duration: 1.5,
              ease: "power3.inOut",
            },
            t,
          ),
            (t += 1.1));
        else gsap.set(W, cam(0));
        m.add(reveal(i), t);
        t += HOLD[i];
        if (i < 5)
          m.to(
            gates[i],
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              ease: "back.out(2)",
            },
            t - 0.9,
          );
      });
      /* pull back: the whole road in view, everything but our stage dimmed */
      m.addLabel("s6", t)
        .add(() => mark(6), t)
        .to(
          W,
          {
            ...cam(6),
            duration: 1.8,
            ease: "power3.inOut",
          },
          t,
        )
        .add(() => dim(true), t + 0.9)
        .fromTo(
          "#rlOur",
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.6,
          },
          t + 1.5,
        )
        .fromTo(
          "#rlOv",
          {
            opacity: 0,
            y: -10,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          t + 1.7,
        );
      deck.loops.push(m);
      tl.add(() => m.play(0), 0.5);
      deck.loop($$(".rlf1", sc), {
        strokeDashoffset: -450,
        duration: 2.4,
        ease: "none",
        repeat: -1,
      });
      deck.loop($$(".rlf2", sc), {
        strokeDashoffset: 370,
        duration: 2.9,
        ease: "none",
        repeat: -1,
      });
      deck.loop($$(".rlring", sc), {
        attr: {
          r: 26,
        },
        opacity: 0,
        duration: 1.5,
        ease: "power1.out",
        repeat: -1,
        stagger: 0.4,
      });
      $$(".rlup", sc).forEach((d, k) => {
        const x = +d.dataset.x;
        gsap.set(d, {
          x,
          y: 812,
        });
        const u = gsap
          .timeline({
            repeat: -1,
            delay: k * 0.5,
          })
          .fromTo(
            d,
            {
              y: 812,
              opacity: 1,
            },
            {
              y: 758,
              opacity: 0,
              duration: 1.2,
              ease: "power1.in",
            },
          );
        deck.loops.push(u);
      });
      deck.loop("#rlOur", {
        strokeOpacity: 0.5,
        duration: 1.3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      /* the numbered buttons jump to a stage; the last one to the whole road */
      $(".rlnav", sc).addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        const i = +b.dataset.i;
        if (i < 6) {
          dim(false);
          gsap.to("#rlOv,#rlOur", {
            opacity: 0,
            duration: 0.3,
          });
        }
        m.play("s" + i);
      });
    },
  };
});
