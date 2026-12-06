// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «dev-phases» — ست مراحل لتطوير المنصة
 * Reads from the project JSON: devPhases
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, I, ic, still } = deck;
  const { devPhases } = deck.data;
  /* v177 · a modern saloon in side view: shaped body with a waist line, tinted glass with a reflection, alloy wheels, head and tail lights */
  const rlCar = (c, flip) =>
    `<g${flip ? "" : ' transform="scale(-1 1)"'}><defs><linearGradient id="rcB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e58a"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="#9c800f"/></linearGradient><linearGradient id="rcG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe6ef"/><stop offset=".55" stop-color="#4f6f7e"/><stop offset="1" stop-color="#22343c"/></linearGradient><radialGradient id="rcR"><stop offset="0" stop-color="#f1f4f3"/><stop offset=".7" stop-color="#9aa5a3"/><stop offset="1" stop-color="#5d6765"/></radialGradient><radialGradient id="rcL" cx="1" cy=".5" r="1"><stop offset="0" stop-color="#fff7c9" stop-opacity=".9"/><stop offset="1" stop-color="#fff7c9" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="0" cy="14.5" rx="31" ry="3.2" fill="#000" opacity=".42"/><path d="M30 2l26-5v14l-26-5z" fill="url(#rcL)" opacity=".75"/>
 <path d="M-31 8.5Q-32 3.5 -28 1.5L-21 -.5Q-15 -2 -11 -6.5Q-6.5 -11.5 1 -11.5H9Q15.5 -11.5 20 -6L23.5 -1.5Q30 -.5 31.5 2.5Q32.5 5 31.5 8.5Q31 10 29 10H-29Q-31 10 -31 8.5Z" fill="url(#rcB)" stroke="#7a640a" stroke-width=".8"/>
 <path d="M-9.5 -5.5Q-5.5 -10 1 -10H5.5V-1.2H-13.5Q-12 -3 -9.5 -5.5ZM7.5 -10H9Q14.5 -10 18 -5.5L20.3 -1.2H7.5Z" fill="url(#rcG)"/><path d="M-7 -6.5L-2.5 -9.2M10 -8.8L13.5 -5.8" stroke="#fff" stroke-opacity=".7" stroke-width="1.1" stroke-linecap="round"/>
 <path d="M6.5 -10.5V8M-27 3.2H29.5" stroke="#7a640a" stroke-opacity=".55" stroke-width=".7"/><path d="M-26 1.6Q2 .4 30 2.2" fill="none" stroke="#fff6c4" stroke-opacity=".55" stroke-width=".9"/>
 <rect x="-2" y="0.5" width="4" height="1.1" rx=".5" fill="#5f4f08"/><rect x="11" y="0.5" width="4" height="1.1" rx=".5" fill="#5f4f08"/>
 <path d="M28.5 1.8Q31.5 2.2 31.8 4.6L28.8 4.4Z" fill="#fff9d6"/><path d="M-30.6 2.6L-28.4 2.2V5.4L-31 5.6Z" fill="#e0564a"/><rect x="-31.5" y="7" width="63" height="2.2" rx="1.1" fill="#2c3533" opacity=".85"/>
 ${[-17.5, 18].map((x) => `<g transform="translate(${x} 10)"><circle r="6.6" fill="#0c1211"/><circle r="4.4" fill="url(#rcR)"/>${[0, 72, 144, 216, 288].map((a) => `<path d="M0 0L0 -3.8" transform="rotate(${a})" stroke="#4d5654" stroke-width="1.2" stroke-linecap="round"/>`).join("")}<circle r="1.3" fill="#2f3735"/></g>`).join("")}</g>`;
  const DVX = (i) => 1241 - i * 226;
  const DVY = (i) => (i % 2 ? 232 : 204);
  const DVPATH = (() => {
    let d = "M1354 218",
      xa = 1354;
    devPhases.forEach((p, i) => {
      const xb = DVX(i) - 113,
        yc = 218 + (DVY(i) - 218) * 1.33;
      d += `C${xa - 81} ${yc} ${xb + 81} ${yc} ${xb} 218`;
      xa = xb;
    });
    return d;
  })();
  /* 21 dev method: six phases as signs along one road; a car passes them in order and each lights up as it is reached */
  return {
    html: `<div class="dvw">
 <svg id="dvs" viewBox="0 0 1354 350" style="width:100%;height:350px;display:block;overflow:visible">
  <path d="${DVPATH}" fill="none" stroke="#B99C16" stroke-width="62" stroke-linecap="butt" class="dvroad"/><path d="${DVPATH}" fill="none" stroke="#1d2623" stroke-width="56" class="dvroad"/>
  <path id="dvLane" d="${DVPATH}" fill="none" stroke="#f3f1e8" stroke-opacity=".6" stroke-width="3" stroke-dasharray="26 20"/><path id="dvPath" d="${DVPATH}" fill="none" stroke="none"/>
  <path id="dvDone" d="${DVPATH}" fill="none" stroke="#e3c64a" stroke-width="5" stroke-linecap="round" transform="translate(0 -37)" opacity=".0"/>
  ${devPhases
    .map((p, i) => {
      const x = DVX(i),
        y = DVY(i);
      return `<g class="dvst" data-i="${i}">
   <path d="M${x} ${y - 30}V138" stroke="#8a9391" stroke-width="6" stroke-linecap="round"/>
   <g class="dvsign"><rect class="dvpl" x="${x - 96}" y="26" width="192" height="112" rx="16"/><rect x="${x - 89}" y="33" width="178" height="98" rx="11" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.5"/>
    <text x="${x - 74}" y="58" text-anchor="middle" font-size="15" font-weight="900" class="dvno" style="direction:ltr">0${i + 1}</text>
    <g class="dvic" transform="translate(${x - 17} 40) scale(1.42)" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${I[p[2]]}</g>
    <text x="${x}" y="114" text-anchor="middle" font-size="21" font-weight="900" class="dvtt">${p[0]}</text></g>
   <circle class="dvdot" cx="${x}" cy="${y}" r="9"/>
   <foreignObject x="${x - 104}" y="${y + 44}" width="208" height="70"><p xmlns="http://www.w3.org/1999/xhtml" class="dvds">${p[1]}</p></foreignObject></g>`;
    })
    .join("")}
  <g id="dvCar"><g id="dvCarIn">${rlCar("#e3c64a", 0)}</g></g>
 </svg>
 <div class="dvcy rise"><b class="dvcyh">${ic("sync")}<span>كل دورة تكرر خمس خطوات</span></b><div class="dvcys">${["متطلبات", "تصميم", "بناء وتكامل", "اختبار وترحيل", "نشر وتمكين"].map((x, i) => `${i ? "<i>←</i>" : ""}<span>${x}</span>`).join("")}<em>ثم تُراجَع مع الهيئة</em></div></div>
 <div class="dvstat">${[
   [20, "نشاطًا في الخطة", "tasks"],
   [14, "دورًا في فريق التنفيذ", "team"],
 ]
   .map((t) => `<div class="pop"><i>${ic(t[2])}</i><b data-n="${t[0]}">0</b><span>${t[1]}</span></div>`)
   .join("")}</div></div>`,
    on: (tl, sc) => {
      const path = $("#dvPath", sc),
        L = path.getTotalLength(),
        car = $("#dvCar", sc),
        cin = $("#dvCarIn", sc),
        sts = $$(".dvst", sc),
        at = sts.map((g, i) => (1354 - DVX(i)) / 1354);
      const place = (t) => {
        const p = path.getPointAtLength(L * t),
          q = path.getPointAtLength(Math.min(L, L * t + 2));
        cin.setAttribute(
          "transform",
          `translate(${p.x.toFixed(1)} ${(p.y - 15).toFixed(1)}) rotate(${((Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI + 180).toFixed(1)}) scale(1.25)`,
        );
      };
      const lit = (n) => sts.forEach((g, i) => g.classList.toggle("on", i < n));
      if (still) {
        lit(6);
        place(0.985);
        return;
      }
      lit(0);
      place(0);
      gsap.set(car, {
        opacity: 0,
      });
      tl.from(
        $$(".dvroad", sc),
        {
          opacity: 0,
          duration: 0.6,
        },
        0.2,
      )
        .fromTo(
          "#dvLane",
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.5,
          },
          0.5,
        )
        .from(
          $$(".dvsign", sc),
          {
            opacity: 0,
            y: -26,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          0.5,
        )
        .from(
          $$(".dvst>path", sc),
          {
            scaleY: 0,
            transformOrigin: "50% 100%",
            duration: 0.4,
            stagger: 0.1,
          },
          0.45,
        )
        .from(
          $$(".dvds", sc),
          {
            opacity: 0,
            y: 10,
            duration: 0.4,
            stagger: 0.1,
          },
          0.8,
        )
        .to(
          car,
          {
            opacity: 1,
            duration: 0.3,
          },
          1.5,
        );
      /* the car drives the whole road; a sign lights up the moment it is reached */
      const st = {
        t: 0,
      };
      let n = 0;
      tl.to(
        st,
        {
          t: 0.985,
          duration: 7.5,
          ease: "power1.inOut",
          onUpdate: () => {
            place(st.t);
            let k = 0;
            at.forEach((a) => {
              if (st.t >= a - 0.012) k++;
            });
            if (k != n) {
              n = k;
              lit(n);
              const g = $(".dvsign", sts[n - 1]);
              g &&
                gsap.fromTo(
                  g,
                  {
                    scale: 1.12,
                    transformOrigin: "50% 100%",
                  },
                  {
                    scale: 1,
                    duration: 0.6,
                    ease: "elastic.out(1,.45)",
                  },
                );
            }
          },
        },
        1.7,
      );
      tl.add(
        () =>
          deck.loop("#dvLane", {
            strokeDashoffset: 46,
            duration: 1.1,
            ease: "none",
            repeat: -1,
          }),
        1.2,
      );
    },
  };
});
