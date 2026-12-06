// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «counters» — رحلة القراءة: من الطريق إلى المركز مباشرة
 * Reads from the project JSON: — (the illustration's own labels live in this file)
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, still } = deck;
  /* 7 counters journey */
  const CJ = {
    lab: (x, y, t, u, c) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-size="20" font-weight="900" fill="${c || "var(--ink)"}">${t}</text><text x="${x}" y="${y + 23}" text-anchor="middle" font-size="14.5" font-weight="600" fill="var(--mute)">${u}</text>`,
    counter: (
      x,
      b,
    ) => `<rect x="${x - 104}" y="${b - 12}" width="208" height="22" rx="3" fill="#1f2826"/><path d="M${x - 104} ${b - 11}H${x + 104}" stroke="#B99C16" stroke-width="2"/><path d="M${x - 96} ${b}H${x + 100}" stroke="#f3f1e8" stroke-opacity=".5" stroke-width="2" stroke-dasharray="16 12"/>
  <g transform="translate(${x - 78} ${b - 2}) scale(.55)"><path d="M0 -12L3 -24Q5 -29 13 -30L34 -33L48 -47Q52 -51 60 -51H90Q98 -51 102 -46L112 -32Q120 -30 120 -23V-12Z" fill="#cfd6d2" stroke="#5f696d" stroke-width="1.5"/><path d="M40 -35L51 -47H70V-35ZM74 -47H90Q95 -47 98 -43L104 -35H74Z" fill="#4e738a"/><circle cx="26" cy="-11" r="11" fill="#0c1211"/><circle cx="96" cy="-11" r="11" fill="#0c1211"/><circle cx="26" cy="-11" r="5" fill="#aeb7b4"/><circle cx="96" cy="-11" r="5" fill="#aeb7b4"/></g>
  <path d="M${x + 52} ${b - 50}V${b - 76}" stroke="#8a9391" stroke-width="3.5"/><rect x="${x + 40}" y="${b - 92}" width="24" height="16" rx="3.500" fill="#20282a" stroke="#8a9391" stroke-width="1.4"/><path d="M${x + 32} ${b - 91}a15 15 0 000 14M${x + 24} ${b - 96}a24 24 0 000 24" fill="none" stroke="var(--gold-hi)" stroke-width="2.2" stroke-linecap="round"/>
  <rect x="${x + 38}" y="${b - 50}" width="28" height="38" rx="3" fill="#2a3633" stroke="#8a9391" stroke-width="1.4"/><circle class="gled" cx="${x + 52}" cy="${b - 40}" r="2.8" fill="#5fd08f"/><path d="M${x + 44} ${b - 30}h16M${x + 44} ${b - 23}h16" stroke="#8a9391" stroke-width="1.5"/>`,
  };
  return {
    html: `<svg id="cntj" viewBox="0 0 1354 486" style="width:100%;height:100%;display:block" aria-hidden="true">
 <text class="pop" x="1346" y="34" text-anchor="start" font-size="26" font-weight="900" fill="#A39383">قبل</text><text class="pop" x="1346" y="286" text-anchor="start" font-size="26" font-weight="900" fill="var(--gold-hi)">الآن</text>
 <path id="pOld" class="fade" d="M1150 140H930C870 140 850 62 790 62H650C590 62 570 140 510 140H250" fill="none" stroke="#c0564a" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/>
 <path class="fade" d="M1150 380H250" stroke="var(--track)" stroke-width="9" stroke-linecap="round"/><path id="pNew" class="fade" d="M1150 380H250" fill="none" stroke="var(--gold-hi)" stroke-width="3" stroke-dasharray="12 10"/>
 <g class="pop"><rect x="58" y="296" width="712" height="184" rx="20" fill="rgba(77,127,113,.10)" stroke="var(--gold-hi)" stroke-width="2" stroke-dasharray="10 8"/><rect x="560" y="282" width="196" height="30" rx="15" fill="var(--bgs)" stroke="var(--gold-hi)" stroke-width="2"/><text x="658" y="303" text-anchor="middle" font-size="15.5" font-weight="900" fill="var(--gold-hi)">داخل مركز التحكم</text></g>
 <g class="pop">${CJ.counter(1230, 172)}${CJ.lab(1230, 204, "العدّاد", "على الطريق")}</g>
 <g class="pop"><path d="M908 166a30 30 0 016-59a44 44 0 0184-11a36 36 0 0166 20a27 27 0 012 50z" fill="var(--panel)" stroke="#A39383" stroke-width="2.2" stroke-dasharray="7 6" stroke-linejoin="round"/>${AIC("globe", 986, 128, "#A39383", 1.7, 1.6)}
  <rect x="1012" y="150" width="76" height="26" rx="13" fill="#3a2f2c" stroke="#c0564a" stroke-width="1.5"/>${[0, 1, 2, 3].map((i) => `<circle class="ipd" cx="${1030 + i * 13.5}" cy="163" r="3.6" fill="#d98a80"/>`).join("")}${CJ.lab(980, 204, "إنترنت عام", "عنوان متغيّر")}</g>
 <g class="pop"><rect x="684" y="6" width="72" height="80" rx="5" fill="#3a3432" stroke="#A39383" stroke-width="2" stroke-dasharray="6 5"/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${695 + c * 18}" y="${16 + r * 19}" width="11" height="11" rx="2" fill="${(r + c) % 2 ? "#d9b98a" : "#5a514c"}"/>`).join("")).join("")}<rect x="712" y="70" width="16" height="16" fill="#241f1d"/><path d="M664 88H776" stroke="#A39383" stroke-width="3" stroke-linecap="round"/>${CJ.lab(720, 114, "طرف خارجي", "خارج المركز", "#d9b98a")}</g>
 <g class="pop"><rect x="462" y="104" width="96" height="66" rx="8" fill="#2a3633" stroke="#8a9391" stroke-width="2"/><path d="M462 126H558M510 104V126" stroke="#8a9391" stroke-width="1.6"/><path d="M476 140h30M476 152h46" stroke="#8a9391" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 5"/>
  <g id="cjLock"><circle cx="548" cy="152" r="24" fill="#3a2422" stroke="#c0564a" stroke-width="2.5"/>${AIC("lock", 548, 152, "#ff9d92", 1.25, 2)}</g>${CJ.lab(510, 204, "بروتوكول مغلق", "لا يُقرأ إلا عند المصنّع")}</g>
 <g class="pop"><path d="M168 150h34l8 20h-50z" fill="#5d6466"/><rect x="118" y="78" width="134" height="74" rx="9" fill="#0b1210" stroke="#76777A" stroke-width="2.5"/><rect x="126" y="86" width="118" height="58" rx="4" fill="#1a2421"/><g id="cjClk">${AIC("clock", 185, 115, "#A39383", 1.5, 1.8)}</g><rect x="140" y="170" width="90" height="6" rx="3" fill="#76777A"/>${CJ.lab(185, 204, "المركز", "عبر طرف خارجي")}</g>
 <g class="pop">${CJ.counter(1230, 412)}${CJ.lab(1230, 444, "العدّاد", "على الطريق")}</g>
 <g class="pop"><rect x="846" y="352" width="172" height="56" rx="28" fill="#35594f" stroke="#e3c64a" stroke-width="2.5"/><ellipse cx="1004" cy="380" rx="12" ry="24" fill="#27443c" stroke="#e3c64a" stroke-width="2"/><ellipse cx="860" cy="380" rx="12" ry="24" fill="#27443c" stroke="#e3c64a" stroke-width="2"/><path id="cjTun" d="M992 380H872" stroke="#f0d968" stroke-width="3" stroke-dasharray="10 8" stroke-linecap="round"/>
  <circle cx="932" cy="350" r="20" fill="#4D7F71" stroke="var(--bgs)" stroke-width="3"/>${AIC("shield", 932, 350, "#fff", 0.95)}${CJ.lab(932, 444, "شبكة خاصة APN", "عنوان ثابت لكل عدّاد")}</g>
 <g class="pop"><rect x="520" y="318" width="84" height="94" rx="9" fill="#22302c" stroke="#B99C16" stroke-width="2.2"/>${[0, 1, 2].map((r) => `<rect x="528" y="${327 + r * 28}" width="68" height="20" rx="4" fill="rgba(255,255,255,.07)"/>${[0, 1, 2].map((c) => `<circle class="gled" cx="${536 + c * 9}" cy="${337 + r * 28}" r="2.6" fill="${c == 1 ? "#e3c64a" : "#5fd08f"}"/>`).join("")}<path d="M568 ${337 + r * 28}h22" stroke="#8a9391" stroke-width="3" stroke-dasharray="3 3"/>`).join("")}
  <g id="cjOpen"><circle cx="608" cy="408" r="21" fill="#e3c64a" stroke="var(--bgs)" stroke-width="3"/>${AIC("unlock", 608, 408, "#1a1a12", 1.05, 2.2)}</g>${CJ.lab(562, 444, "مستمع داخل المركز", "يستقبل ويفكّ البروتوكول")}</g>
 <g class="pop"><path d="M182 390h36l8 20h-52z" fill="#5d6466"/><rect x="126" y="310" width="148" height="82" rx="10" fill="#0b1210" stroke="#e3c64a" stroke-width="2.5"/><rect x="134" y="318" width="132" height="66" rx="4" fill="#14231f"/><rect x="134" y="318" width="132" height="13" rx="4" fill="#4D7F71"/>${[26, 40, 22, 46, 34, 50].map((h, i) => `<rect class="cjBar" x="${144 + i * 19}" y="${378 - h}" width="12" height="${h}" rx="2.500" fill="${i == 5 ? "#e3c64a" : "#7fb5a5"}"/>`).join("")}<rect x="152" y="410" width="96" height="6" rx="3" fill="#76777A"/>${CJ.lab(200, 444, "المنصة", "قراءة مباشرة", "var(--gold-hi)")}</g>
 <circle id="pk1" r="8" fill="#c0564a"/><circle id="pk2" r="8" fill="#e3c64a"/><circle id="pk3" r="8" fill="#e3c64a"/></svg>`,
    on: (tl, sc) => {
      gsap.set("#pk1,#pk2,#pk3", {
        opacity: 0,
      });
      if (still) return;
      const P1 = $("#pOld"),
        L1 = P1.getTotalLength(),
        P2 = $("#pNew"),
        L2 = P2.getTotalLength(),
        at = (d, p, L, t) => {
          const q = p.getPointAtLength(t * L);
          d.setAttribute("cx", q.x);
          d.setAttribute("cy", q.y);
        };
      const o = {
          t: 0,
        },
        d1 = $("#pk1"),
        m = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.8,
          delay: 1.6,
        });
      m.set(
        d1,
        {
          opacity: 1,
        },
        0,
      )
        .fromTo(
          o,
          {
            t: 0,
          },
          {
            t: 0.36,
            duration: 1.6,
            ease: "none",
            onUpdate: () => at(d1, P1, L1, o.t),
          },
          0,
        )
        .to(
          {},
          {
            duration: 0.9,
          },
          1.6,
        )
        .to(
          o,
          {
            t: 0.72,
            duration: 1.8,
            ease: "none",
            onUpdate: () => at(d1, P1, L1, o.t),
          },
          2.5,
        )
        .to(
          "#cjLock",
          {
            rotation: 10,
            transformOrigin: "50% 50%",
            duration: 0.09,
            yoyo: true,
            repeat: 9,
          },
          4.3,
        )
        .to(
          o,
          {
            t: 1,
            duration: 1.6,
            ease: "none",
            onUpdate: () => at(d1, P1, L1, o.t),
          },
          5.3,
        )
        .to(
          d1,
          {
            opacity: 0,
            duration: 0.3,
          },
          6.9,
        );
      deck.loops.push(m);
      [
        ["#pk2", 0],
        ["#pk3", 1.1],
      ].forEach(([q, dl]) => {
        const d = $(q),
          v = {
            t: 0,
          };
        deck.loop(v, {
          t: 1,
          duration: 2.2,
          delay: 1.6 + dl,
          ease: "none",
          repeat: -1,
          onStart() {
            gsap.set(d, {
              opacity: 1,
            });
          },
          onUpdate() {
            at(d, P2, L2, v.t);
          },
          onRepeat() {
            gsap.fromTo(
              $$(".cjBar", sc),
              {
                opacity: 0.25,
              },
              {
                opacity: 1,
                duration: 0.35,
                stagger: 0.06,
                ease: "power1.out",
              },
            );
          },
        });
      });
      deck.loop("#pNew", {
        strokeDashoffset: 88,
        duration: 2,
        ease: "none",
        repeat: -1,
      });
      deck.loop("#cjTun", {
        strokeDashoffset: 36,
        duration: 0.9,
        ease: "none",
        repeat: -1,
      });
      deck.loop($$(".gled", sc), {
        opacity: 0.25,
        duration: 0.45,
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.12,
          from: "random",
        },
      });
      deck.loop($$(".ipd", sc), {
        opacity: 0.15,
        duration: 0.35,
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.14,
          from: "random",
        },
      });
      deck.loop("#cjClk", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 6,
        ease: "none",
        repeat: -1,
      });
      deck.loop("#cjOpen", {
        scale: 1.12,
        transformOrigin: "50% 50%",
        duration: 0.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    },
  };
});
