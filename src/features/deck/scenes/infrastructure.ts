// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «infrastructure» — من ثلاثة خوادم… إلى بيئة سحابية
 * Reads from the project JSON: infrastructure
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, AIC, I } = deck;
  const { infrastructure } = deck.data;
  const PART = {
    cpu: (f) => {
      const pins = [-32, -16, 0, 16, 32].map((v) => `M${v} -48V-60M${v} 48V60M-48 ${v}H-60M48 ${v}H60`).join("");
      return `<path d="${pins}" stroke="var(--gold-hi)" stroke-width="4" stroke-linecap="round"/><rect x="-48" y="-48" width="96" height="96" rx="12" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="2.5"/><rect x="-30" y="-30" width="60" height="60" rx="6" fill="rgba(227,198,74,.12)" stroke="#B99C16" stroke-width="1.5"/><rect class="lvl" x="-30" y="${(30 - 60 * f).toFixed(1)}" width="60" height="${(60 * f).toFixed(1)}" rx="5" fill="#e3c64a"/><rect class="glow" x="-30" y="-30" width="60" height="60" rx="6" fill="none" stroke="#e3c64a" stroke-width="2"/><path d="M-14 -4H14M-14 6H6" stroke="#1a1a12" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><circle cx="-39" cy="-39" r="3" fill="var(--gold-hi)"/>`;
    },
    ram: (f) => {
      const n = Math.round(f * 10);
      return `<rect x="-88" y="-30" width="176" height="52" rx="6" fill="#35594f" stroke="#7fb5a5" stroke-width="2"/><path d="M-82 29H-10M-2 29H82" stroke="#B99C16" stroke-width="10" stroke-dasharray="5 3"/><path d="M-88 -8a8 8 0 010 16M88 -8a8 8 0 000 16" fill="var(--bgs)" stroke="#7fb5a5" stroke-width="2"/>${[...Array(10)].map((_, i) => `<rect class="rc${i < n ? " lit" : ""}" x="${(-76 + i * 15.4).toFixed(1)}" y="-20" width="11.5" height="32" rx="2.5" fill="${i < n ? "#e3c64a" : "rgba(255,255,255,.16)"}"/>`).join("")}`;
    },
    gpu: (f) => {
      const fan = (x) =>
        `<g transform="translate(${x} -3)"><circle r="23" fill="rgba(227,198,74,.12)" stroke="#B99C16" stroke-width="1.5"/><g class="fan">${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M0 0C5 -7 13 -9 19 -5" transform="rotate(${a})" fill="none" stroke="#e3c64a" stroke-width="3.2" stroke-linecap="round"/>`).join("")}</g><circle r="5" fill="#e3c64a"/></g>`;
      return `<path d="M-56 36H14" stroke="#B99C16" stroke-width="10" stroke-dasharray="5 3"/><path d="M76 -42V42" stroke="var(--gold-hi)" stroke-width="4.5" stroke-linecap="round"/><rect x="-72" y="-34" width="144" height="64" rx="9" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="2.5"/>${fan(-34)}${fan(32)}<circle cx="-62" cy="-24" r="3" fill="var(--gold-hi)"/>`;
    },
    disk: (f) => {
      const yl = (40 - 80 * f).toFixed(1);
      return `<path d="M-48 -40V40A48 14 0 0048 40V-40" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="2.5"/><g class="lvl"><path d="M-46.5 ${yl}A46.5 13 0 0046.5 ${yl}V40A46.5 13 0 01-46.5 40Z" fill="#e3c64a" fill-opacity=".85"/><ellipse cx="0" cy="${yl}" rx="46.5" ry="13" fill="#f0d968"/></g><path d="M-48 -13A48 14 0 0048 -13M-48 14A48 14 0 0048 14" fill="none" stroke="var(--ink)" stroke-opacity="0.5" stroke-width="2"/><ellipse cx="0" cy="-40" rx="48" ry="14" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="2.5"/><ellipse cx="0" cy="-40" rx="14" ry="4" fill="none" stroke="var(--gold-hi)" stroke-width="2"/><circle cx="34" cy="50" r="3" fill="#7fb5a5"/>`;
    },
  };
  const gpuPill = (x, y, w, t) =>
    `<g class="gpu"><rect x="${x}" y="${y}" width="${w}" height="36" rx="18" fill="var(--cb)" stroke="var(--gold-hi)" stroke-width="1.6"/><g transform="translate(${x + 14} ${y + 8})" fill="none" stroke="var(--gold-hi)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="0" y="2" width="26" height="14" rx="2.5"/><circle cx="9" cy="9" r="3.6"/><path d="M17 7h5M17 11h5M4 16v3.5M9.5 16v3.5M15 16v3.5"/></g><text x="${x + w - 14}" y="${y + 24}" text-anchor="end" font-size="16" font-weight="800" fill="var(--ink)" style="direction:ltr;unicode-bidi:isolate">${t}</text></g>`;
  return {
    html: `<svg id="inf" viewBox="0 0 1354 566" style="width:100%;height:100%;overflow:visible">
 ${[
   [1250, "11", 0, "خادمًا افتراضيًا يعمل"],
   [1010, "2", 0, "مركز بيانات افتراضي"],
 ]
   .map(
     (t) =>
       `<g class="pop"><text x="${t[0]}" y="52" text-anchor="middle" font-size="44" font-weight="900" fill="var(--gold-hi)" class="nv" data-v="${t[1]}" data-d="0">${t[1]}</text><text x="${t[0]}" y="82" text-anchor="middle" font-size="16.5" font-weight="600" fill="var(--mute)">${t[3]}</text></g>`,
   )
   .join("")}
 <path class="draw" d="M716 96C716 150 1020 118 1020 172" fill="none" stroke="var(--track)" stroke-width="10" stroke-linecap="round"/><path class="draw" d="M638 96C638 150 334 118 334 172" fill="none" stroke="var(--track)" stroke-width="10" stroke-linecap="round"/>
 <path id="cbp" class="cbf" d="M716 96C716 150 1020 118 1020 172" fill="none" stroke="var(--gold-hi)" stroke-width="2.5" stroke-dasharray="10 9"/><path id="cba" class="cbf" d="M638 96C638 150 334 118 334 172" fill="none" stroke="var(--gold-hi)" stroke-width="2.5" stroke-dasharray="10 9"/>
 ${[0, 1, 2, 3].map((i) => `<circle class="pk" id="ipk${i}" r="6" fill="#e3c64a"/>`).join("")}
 <g class="pop"><g id="icloud"><path d="M577 102a38 38 0 018-75a56 56 0 01106-14a46 46 0 0184 26a34 34 0 012 63z" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="3" stroke-linejoin="round"/><text x="677" y="60" text-anchor="middle" font-size="26" font-weight="900" fill="var(--ink)">السحابة</text>${AIC("pin", 741, 82, "var(--gold-hi)", 0.72, 2.2)}<text x="668" y="88" text-anchor="middle" font-size="17" font-weight="800" fill="var(--gold-hi)">داخل المملكة</text></g></g>
 ${infrastructure
   .map(
     (
       v,
     ) => `<g class="pop"><rect x="${v.cx - 310}" y="172" width="620" height="62" rx="14" fill="var(--panel)" stroke="#4D7F71" stroke-width="2.5"/><rect x="${v.cx + 262}" y="184" width="38" height="38" rx="10" fill="#4D7F71"/><g transform="translate(${v.cx + 270} 192) scale(.92)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[v.k == "p" ? "cop" : "spark"]}</g><text x="${v.cx + 250}" y="211" text-anchor="start" font-size="22" font-weight="900" fill="var(--ink)">${v.t}</text>
  ${[...Array(v.n)].map((_, i) => `<g class="slot"><rect x="${v.cx - 296 + i * 20}" y="186" width="15" height="34" rx="4" fill="#35594f" stroke="#7fb5a5" stroke-width="1.2"/><circle class="led" cx="${v.cx - 288.5 + i * 20}" cy="194" r="3" fill="#e3c64a"/><path d="M${v.cx - 292.5 + i * 20} 205h8M${v.cx - 292.5 + i * 20} 211h8" stroke="#fff" stroke-opacity=".5" stroke-width="1.6"/></g>`).join("")}
  <text x="${v.cx - 296 + v.n * 20 + 8}" y="209" text-anchor="end" font-size="16" font-weight="700" fill="var(--mute)">${v.nt}</text></g>
  ${v.c
    .map((c, i) => {
      const sp = v.c.length > 3 ? 152 : 200,
        x = v.cx + (sp * (v.c.length - 1)) / 2 - i * sp;
      return `<path class="gd" d="M${x} 236V262" stroke="var(--gold-hi)" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/><g class="comp" data-x="${x}" data-cx="${v.cx}"><g transform="scale(${v.c.length > 3 ? 0.88 : 1})">${PART[c[0]](c[4])}</g></g>
   <g class="lb"><text x="${x}" y="426" text-anchor="middle" font-size="36" font-weight="900" fill="var(--ink)" style="direction:ltr;unicode-bidi:isolate"><tspan class="nv" data-v="${c[1]}" data-d="${c[2]}">${c[1]}</tspan><tspan font-size="18" font-weight="700" fill="var(--mute)" dx="6">${c[3]}</tspan></text><text x="${x}" y="457" text-anchor="middle" font-size="20" font-weight="900" fill="var(--gold-hi)" style="unicode-bidi:plaintext">${c[5]}</text><text x="${x}" y="482" text-anchor="middle" font-size="15.5" fill="var(--mute)">${c[6]}</text></g>`;
    })
    .join("")}`,
   )
   .join("")}
 <g class="pop" id="onp"><g transform="translate(-34 0)"><path d="M262 106H520" stroke="var(--gold-hi)" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/><path d="M318 32V20a6 6 0 016-6h134a6 6 0 016 6v12" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="3" stroke-linejoin="round"/>
  <rect x="284" y="32" width="214" height="72" rx="10" fill="var(--panel)" stroke="var(--gold-hi)" stroke-width="3"/>${[0, 1, 2, 3, 4].map((k) => `<circle class="led" cx="${343 + k * 24}" cy="23" r="2.6" fill="#e3c64a"/>`).join("")}
  <text x="391" y="64" text-anchor="middle" font-size="20" font-weight="900" fill="var(--ink)">مركز ذكاء اصطناعي</text><text x="391" y="90" text-anchor="middle" font-size="17" font-weight="800" fill="var(--gold-hi)" style="direction:ltr">On-Prem</text>
  <path d="M236 60H278" stroke="var(--gold-hi)" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/><g transform="translate(150 50) scale(.78)">${PART.gpu(1)}</g><text x="150" y="104" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)" style="direction:ltr;unicode-bidi:isolate">NVIDIA RTX 5090</text></g></g>
 <g class="pop"><path d="M24 508H1330" stroke="var(--ink)" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="2 9" stroke-linecap="round"/>${[
   [1040, "120", "GHz معالجة مستخدمة"],
   [677, "724", "GB ذاكرة مستخدمة"],
   [314, "8", "TB تخزين مستخدم"],
 ]
   .map(
     (t) =>
       `<text x="${t[0]}" y="548" text-anchor="middle" font-size="17" font-weight="600" fill="var(--mute)"><tspan class="nv" data-v="${t[1]}" data-d="0" font-size="32" font-weight="900" fill="var(--gold-hi)">${t[1]}</tspan><tspan dx="-10"> ${t[2]}</tspan></text>`,
   )
   .join("")}</g></svg>`,
    on: (tl, sc) => {
      const comps = $$(".comp", sc);
      comps.forEach((c) =>
        gsap.set(c, {
          x: +c.dataset.x,
          y: 332,
          scale: 1,
          opacity: 1,
          rotation: 0,
        }),
      );
      gsap.set($$(".cbf,.pk", sc), {
        opacity: 0,
      });
      tl.from(
        $$(".slot", sc),
        {
          scaleY: 0,
          opacity: 0,
          transformOrigin: "50% 100%",
          duration: 0.35,
          stagger: 0.05,
          ease: "back.out(2)",
        },
        1.3,
      )
        .to(
          $$(".cbf", sc),
          {
            opacity: 1,
            duration: 0.4,
          },
          1.5,
        )
        .from(
          comps,
          {
            x: (i) => +comps[i].dataset.cx,
            y: 203,
            scale: 0.12,
            opacity: 0,
            rotation: (i) => [-40, 25, -25][i % 3],
            transformOrigin: "50% 50%",
            duration: 0.9,
            stagger: 0.12,
            ease: "back.out(1.5)",
          },
          1.8,
        )
        .from(
          $$(".gd", sc),
          {
            opacity: 0,
            duration: 0.4,
            stagger: 0.06,
          },
          2.5,
        )
        .from(
          $$(".lb", sc),
          {
            y: 14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.07,
            ease: "power2.out",
          },
          2.5,
        )
        .from(
          $$(".lvl", sc),
          {
            scaleY: 0,
            transformOrigin: "50% 100%",
            duration: 1.1,
            stagger: 0.12,
            ease: "power2.out",
          },
          2.8,
        )
        .from(
          $$(".rc.lit", sc),
          {
            opacity: 0,
            duration: 0.2,
            stagger: 0.04,
          },
          2.8,
        );
      $$(".nv", sc).forEach((t) => {
        const v = +t.dataset.v,
          d = +t.dataset.d,
          o = {
            v: 0,
          };
        tl.to(
          o,
          {
            v,
            duration: 1.3,
            ease: "power2.out",
            onUpdate() {
              t.textContent = o.v.toFixed(d);
            },
          },
          t.closest(".lb") ? 2.7 : 0.6,
        );
      });
      tl.add(() => {
        const run = (dot, path, delay) => {
          const p = $(path),
            L = p.getTotalLength(),
            o = {
              t: 0,
            };
          deck.loop(o, {
            t: 1,
            duration: 1.8,
            delay,
            ease: "none",
            repeat: -1,
            repeatDelay: 0.6,
            onStart() {
              gsap.set(dot, {
                opacity: 1,
              });
            },
            onUpdate() {
              const q = p.getPointAtLength(o.t * L);
              $(dot).setAttribute("cx", q.x);
              $(dot).setAttribute("cy", q.y);
            },
          });
        };
        run("#ipk0", "#cbp", 0);
        run("#ipk1", "#cbp", 1.2);
        run("#ipk2", "#cba", 0.5);
        run("#ipk3", "#cba", 1.7);
        deck.loop($$(".cbf", sc), {
          strokeDashoffset: -76,
          duration: 1.6,
          ease: "none",
          repeat: -1,
        });
        deck.loop("#icloud", {
          y: -6,
          duration: 2.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        deck.loop($$(".led", sc), {
          opacity: 0.25,
          duration: 0.5,
          yoyo: true,
          repeat: -1,
          stagger: {
            each: 0.13,
            from: "random",
          },
        });
        deck.loop($$(".fan", sc), {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 1.6,
          ease: "none",
          repeat: -1,
        });
        deck.loop($$(".glow", sc), {
          scale: 1.35,
          opacity: 0,
          transformOrigin: "50% 50%",
          duration: 1.6,
          ease: "power1.out",
          repeat: -1,
        });
        deck.loop(comps, {
          y: "-=7",
          duration: 2.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.18,
        });
      }, 3.6);
    },
  };
});
