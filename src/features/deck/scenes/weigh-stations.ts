// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «weigh-stations» — شاحنة مرخّصة… تعبر دون توقف
 * Reads from the project JSON: —
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, flow, ic, still } = deck;
  /* 9 weigh initiative */
  return {
    html: `<div class="fill">
 <div class="wimw"><svg id="wim" viewBox="135 0 1083 226" style="width:100%;height:282px;display:block" aria-hidden="true">
<defs><linearGradient id="wAsp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3532"/><stop offset="1" stop-color="#141b19"/></linearGradient>
<linearGradient id="wCab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63a08e"/><stop offset=".55" stop-color="#4D7F71"/><stop offset="1" stop-color="#2f5148"/></linearGradient>
<linearGradient id="wGls" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfdbe8"/><stop offset="1" stop-color="#3b5a6c"/></linearGradient>
<linearGradient id="wStl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe5e7"/><stop offset=".5" stop-color="#9aa5a9"/><stop offset="1" stop-color="#5f696d"/></linearGradient>
<linearGradient id="wBox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e3e8e6"/><stop offset="1" stop-color="#bcc5c2"/></linearGradient><linearGradient id="wDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c8588"/><stop offset="1" stop-color="#454c4e"/></linearGradient>
<radialGradient id="wRim"><stop offset="0" stop-color="#eef1f0"/><stop offset="1" stop-color="#8d9694"/></radialGradient>
<linearGradient id="wBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c64a" stop-opacity=".9"/><stop offset="1" stop-color="#e3c64a" stop-opacity="0"/></linearGradient>
<linearGradient id="wHead" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#f0d968" stop-opacity=".55"/><stop offset="1" stop-color="#f0d968" stop-opacity="0"/></linearGradient></defs>
<path class="fade" d="M0 152C150 108 260 136 400 128S700 98 860 126S1180 94 1354 130V162H0Z" fill="rgba(var(--ink-rgb),.05)"/>
<g class="fade" stroke="rgba(var(--ink-rgb),.3)" fill="none"><path d="M0 152H1354" stroke-width="3"/><path d="M20 152V162M66 152V162M112 152V162M158 152V162M204 152V162M250 152V162M296 152V162M342 152V162M388 152V162M434 152V162M480 152V162M526 152V162M572 152V162M618 152V162M664 152V162M710 152V162M756 152V162M802 152V162M848 152V162M894 152V162M940 152V162M986 152V162M1032 152V162M1078 152V162M1124 152V162M1170 152V162M1216 152V162M1262 152V162M1308 152V162" stroke-width="2"/></g>
<g class="fade"><path d="M1010 163C920 163 880 144 800 144H520C440 144 400 163 300 163" fill="none" stroke="#3a4542" stroke-width="15" stroke-linecap="round"/><path d="M1010 163C920 163 880 144 800 144H520C440 144 400 163 300 163" fill="none" stroke="#f3f1e8" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="10 9"/></g>
<rect x="0" y="162" width="1354" height="62" fill="url(#wAsp)"/><path d="M0 163H1354" stroke="#B99C16" stroke-width="2.5"/><path id="wLane" d="M0 197H1354" stroke="#f3f1e8" stroke-opacity=".6" stroke-width="3" stroke-dasharray="46 34"/><path d="M0 222H1354" stroke="#f3f1e8" stroke-opacity=".35" stroke-width="2"/>
<g class="pop"><rect x="566" y="139" width="120" height="7" rx="1.5" fill="#868d8f"/><path d="M576 139v7M596 139v7M616 139v7M636 139v7M656 139v7M676 139v7" stroke="#565d5f" stroke-width="1.5"/>
 <rect x="548" y="96" width="5" height="50" fill="#76777A"/><rect x="700" y="100" width="62" height="46" rx="3" fill="var(--panel)" stroke="rgba(var(--ink-rgb),.35)" stroke-width="1.5"/><rect x="708" y="108" width="26" height="18" rx="2" fill="url(#wGls)"/><rect x="742" y="108" width="13" height="38" rx="1.5" fill="#35594f"/>
 <rect x="536" y="88" width="236" height="9" rx="2" fill="#4E738A"/><path d="M536 97H772" stroke="#B99C16" stroke-width="2"/>
 <path d="M612 88V42M700 88V42" stroke="#76777A" stroke-width="4"/><rect x="584" y="4" width="144" height="40" rx="7" fill="#4E738A" stroke="#fff" stroke-width="2.5"/><text x="656" y="31" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">محطة وزن</text>
 <rect x="541" y="102" width="19" height="34" rx="4" fill="#161d1b" stroke="#76777A" stroke-width="1.2"/><circle id="wred" cx="550.5" cy="111" r="5" fill="#e0564a"/><circle id="wgrn" cx="550.5" cy="126" r="5" fill="#5fd08f" opacity=".2"/></g>
<g class="pop"><path d="M1056 163V46H996" fill="none" stroke="#8a9391" stroke-width="5" stroke-linejoin="round"/><path d="M1056 78L1034 46" stroke="#8a9391" stroke-width="3"/><rect x="984" y="46" width="24" height="13" rx="3" fill="#20282a" stroke="#8a9391" stroke-width="1.5"/><circle cx="990" cy="52.5" r="3" fill="#bfdbe8"/><path d="M1012 38a10 10 0 0116 0M1016 42a5 5 0 018 0" fill="none" stroke="var(--gold-hi)" stroke-width="2" stroke-linecap="round"/>
 <text x="1022" y="26" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--mute)">التحقق من الترخيص</text></g>
<path id="wbeam" d="M996 59L930 200H1066Z" fill="url(#wBeam)" opacity="0"/>
<g id="wperm"><path d="M984 50C900 6 600 -6 470 30" fill="none" stroke="var(--gold-hi)" stroke-width="2" stroke-dasharray="4 7" stroke-linecap="round"/><rect x="314" y="2" width="160" height="222" rx="8" fill="#000" opacity=".35" transform="translate(5 6)"/><rect x="314" y="2" width="160" height="222" rx="8" fill="#fff" stroke="var(--gold-hi)" stroke-width="2.5"/><image id="wpimg" x="318" y="6" width="152" height="214" preserveAspectRatio="xMidYMid meet"/><rect id="wscan" x="318" y="6" width="152" height="5" fill="#e3c64a" opacity=".8"/></g>
<g id="trk"><ellipse cx="134" cy="2" rx="140" ry="5" fill="#000" opacity=".4"/><path d="M4 -34L-70 -24V-8L4 -22Z" fill="url(#wHead)"/>
 <rect x="26" y="-25" width="118" height="7" fill="#1b2224"/><rect x="46" y="-24" width="30" height="14" rx="6" fill="url(#wStl)"/><rect x="88" y="-31" width="50" height="6" rx="1" fill="#2c3436"/>
 <path d="M40 -80Q58 -100 78 -98V-80Z" fill="#2f5148"/><path d="M8 -22V-44Q8 -51 14 -55L26 -76Q28 -80 34 -80H74Q78 -80 78 -76V-22Z" fill="url(#wCab)" stroke="#274139" stroke-width="1.2"/>
 <path d="M19 -56L29 -74H52V-56Z" fill="url(#wGls)"/><path d="M24 -58L32 -72" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/><rect x="56" y="-74" width="16" height="14" rx="2" fill="url(#wGls)"/>
 <path d="M54 -76V-24" stroke="#274139" stroke-width="1.2"/><rect x="8" y="-42" width="70" height="4" fill="#B99C16"/><rect x="44" y="-50" width="7" height="2.5" rx="1" fill="#1b2224"/><path d="M19 -58H12V-66" fill="none" stroke="#1b2224" stroke-width="2.5" stroke-linecap="round"/>
 <rect x="2" y="-27" width="14" height="10" rx="2" fill="#20282a"/><rect x="5" y="-37" width="6" height="6" rx="1.5" fill="#f6e58a"/><rect x="20" y="-26" width="8" height="3" fill="#20282a"/>
 <rect x="81" y="-92" width="10" height="40" rx="2" fill="#8d9694" stroke="#5f696d" stroke-width="1"/><path d="M83 -86h6M83 -80h6M83 -74h6M83 -68h6" stroke="#4d5659" stroke-width="1.3"/><circle cx="86" cy="-58" r="2" fill="#5fd08f"/>
 <rect x="90" y="-100" width="170" height="66" rx="3" fill="url(#wBox)" stroke="#8d9694" stroke-width="1.2"/><path d="M118 -100V-34M146 -100V-34M174 -100V-34M202 -100V-34M230 -100V-34" stroke="#aeb7b4" stroke-width="1"/><rect x="90" y="-52" width="170" height="6" fill="#4D7F71"/><rect x="90" y="-46" width="170" height="2.5" fill="#B99C16"/><rect x="90" y="-36" width="170" height="5" fill="#5f696d"/>
 <path d="M150 -30V-7M145 -7H155" stroke="#2c3436" stroke-width="3" stroke-linecap="round"/><rect x="182" y="-30" width="76" height="6" fill="#1b2224"/><rect x="254" y="-30" width="6" height="16" rx="1" fill="#2c3436"/><rect x="258" y="-42" width="3.5" height="6" fill="#e0564a"/>
 <g transform="translate(34 -13)"><circle r="13" fill="#0c1211"/><circle r="12" fill="none" stroke="#2c3533" stroke-width="2"/><g class="whl"><circle r="7" fill="url(#wRim)"/><path d="M0 -6V6M-6 0H6M-4.2 -4.2L4.2 4.2M-4.2 4.2L4.2 -4.2" stroke="#59625f" stroke-width="1.3"/><circle r="2.4" fill="#3d4543"/></g></g><g transform="translate(100 -13)"><circle r="13" fill="#0c1211"/><circle r="12" fill="none" stroke="#2c3533" stroke-width="2"/><g class="whl"><circle r="7" fill="url(#wRim)"/><path d="M0 -6V6M-6 0H6M-4.2 -4.2L4.2 4.2M-4.2 4.2L4.2 -4.2" stroke="#59625f" stroke-width="1.3"/><circle r="2.4" fill="#3d4543"/></g></g><g transform="translate(127 -13)"><circle r="13" fill="#0c1211"/><circle r="12" fill="none" stroke="#2c3533" stroke-width="2"/><g class="whl"><circle r="7" fill="url(#wRim)"/><path d="M0 -6V6M-6 0H6M-4.2 -4.2L4.2 4.2M-4.2 4.2L4.2 -4.2" stroke="#59625f" stroke-width="1.3"/><circle r="2.4" fill="#3d4543"/></g></g><g transform="translate(204 -13)"><circle r="13" fill="#0c1211"/><circle r="12" fill="none" stroke="#2c3533" stroke-width="2"/><g class="whl"><circle r="7" fill="url(#wRim)"/><path d="M0 -6V6M-6 0H6M-4.2 -4.2L4.2 4.2M-4.2 4.2L4.2 -4.2" stroke="#59625f" stroke-width="1.3"/><circle r="2.4" fill="#3d4543"/></g></g><g transform="translate(234 -13)"><circle r="13" fill="#0c1211"/><circle r="12" fill="none" stroke="#2c3533" stroke-width="2"/><g class="whl"><circle r="7" fill="url(#wRim)"/><path d="M0 -6V6M-6 0H6M-4.2 -4.2L4.2 4.2M-4.2 4.2L4.2 -4.2" stroke="#59625f" stroke-width="1.3"/><circle r="2.4" fill="#3d4543"/></g></g>
 <g id="okb"><g transform="translate(0 -8)"><path d="M134 -108l8 9 8 -9z" fill="#4D7F71"/><rect x="-2" y="-146" width="272" height="38" rx="19" fill="#4D7F71" stroke="#e3c64a" stroke-width="2"/><circle cx="248" cy="-127" r="12" fill="#e3c64a"/><path d="M242.500 -127l4 4 7 -8" fill="none" stroke="#1a1a12" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="116" y="-121" text-anchor="middle" font-size="16.5" font-weight="900" fill="#fff">مرخّصة · تعبر دون توقف</text></g></g></g><g id="wstamp" opacity="0"><g transform="rotate(-6 219 44)"><rect x="141" y="18" width="156" height="52" rx="10" fill="none" stroke="var(--gold-hi)" stroke-width="2.5"/><rect x="147" y="24" width="144" height="40" rx="6" fill="none" stroke="var(--gold-hi)" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="273" cy="44" r="11" fill="#e3c64a"/><path d="M267.500 44l4 4 7 -8" fill="none" stroke="#1a1a12" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="204" y="51" text-anchor="middle" font-size="20" font-weight="900" fill="var(--gold-hi)">تم الإطلاق</text></g></g></svg><div class="wlch" id="wlch"><i class="wrb l"></i><i class="wrb r"></i><span class="wlw"><button class="wlb" id="wlb" aria-label="إطلاق المبادرة"><svg class="wsc" viewBox="0 0 64 64" fill="none" stroke="#1a1a12" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><g id="wbA"><path d="M32 32L59 27.500V31.500Z" fill="#1a1a12" stroke-width="1.5"/><path d="M32 32L17 40.500"/><circle cx="11.500" cy="44" r="6.500"/></g><g id="wbB"><path d="M32 32L59 36.500V32.500Z" fill="#1a1a12" stroke-width="1.5"/><path d="M32 32L17 23.500"/><circle cx="11.500" cy="20" r="6.500"/></g><circle cx="32" cy="32" r="2.200" fill="#1a1a12" stroke="none"/></svg></button><span class="wfx"><span class="wsh" id="wsh"></span>${[...Array(16)].map((_, k) => `<i class="wsk" style="--a:${k * 22.5}deg"></i>`).join("")}</span></span><b class="wlt">إطلاق المبادرة</b></div></div>
 ${flow([
   ["الناقل يرسل بيانات الشحنة", "قبل الرحلة", "1", "send"],
   ["يصدر الترخيص آليًا", "برقم ورمز تحقق", "2", "doc"],
   ["يصل بالبريد الإلكتروني", "للناقل", "3", "mail"],
   ["التحقق من الترخيص", "بقراءة الرمز", "4", "scale"],
   ["تسجيل الوصول", "بعد الرحلة", "5", "flag"],
 ])}
 <div style="display:flex;gap:12px;justify-content:flex-end;align-items:center"><span class="lead" data-in style="font-size:18px;margin-left:auto">العمليات اللوجستية تُدار من داخل مركز التحكم الرئيسي.</span><button class="btn line pop" id="permitC">${ic("doc")}<span>صورة الترخيص</span></button><button class="btn pop" id="goShip">${ic("screen")}<span>افتح النظام</span></button></div></div>`,
    on: (tl, sc) => {
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $("#permitC").addEventListener("click", deck.openPermit);
        $("#goShip").addEventListener("click", () => deck.openApp("shipping"));
      }
      $("#wpimg").setAttribute("href", deck.PIMG);
      gsap.set("#trk", {
        x: 1420,
        y: 188,
      });
      gsap.set("#okb", {
        opacity: 0,
        y: 10,
      });
      gsap.set("#wbeam", {
        opacity: 0,
      });
      gsap.set("#wred", {
        opacity: 1,
      });
      gsap.set("#wgrn", {
        opacity: 0.2,
      });
      gsap.set("#wperm", {
        opacity: 0,
        scale: 0.2,
        svgOrigin: "984 50",
      });
      gsap.set("#wscan", {
        y: 0,
      });
      const mute = [$("#wim"), $(".flow2", sc)],
        steps = $$(".fs", sc),
        LIVE_F = "grayscale(0) brightness(1)",
        MUTE_F = "grayscale(1) brightness(.62)";
      const run = () => {
        deck.loop($$(".whl", sc), {
          rotation: -360,
          transformOrigin: "50% 50%",
          duration: 0.55,
          ease: "none",
          repeat: -1,
        });
        deck.loop("#wLane", {
          strokeDashoffset: 0,
          duration: 1,
        });
      };
      const cycle = () => {
        const m = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.8,
        });
        m.fromTo(
          "#trk",
          {
            x: 1420,
          },
          {
            x: -300,
            duration: 7.5,
            ease: "none",
          },
          0,
        )
          .to(
            "#wbeam",
            {
              opacity: 0.55,
              duration: 0.2,
            },
            1.2,
          )
          .to(
            "#wbeam",
            {
              opacity: 0.2,
              duration: 0.14,
              yoyo: true,
              repeat: 7,
            },
            1.4,
          )
          .to(
            "#wbeam",
            {
              opacity: 0,
              duration: 0.3,
            },
            2.75,
          )
          .to(
            "#wperm",
            {
              opacity: 1,
              scale: 1,
              duration: 0.45,
              ease: "back.out(1.6)",
            },
            1.3,
          )
          .fromTo(
            "#wscan",
            {
              y: 0,
            },
            {
              y: 209,
              duration: 1,
              ease: "sine.inOut",
            },
            1.75,
          )
          .to(
            "#wperm",
            {
              opacity: 0,
              scale: 0.2,
              duration: 0.3,
              ease: "power2.in",
            },
            2.95,
          )
          .set(
            "#wred",
            {
              opacity: 0.2,
            },
            3.05,
          )
          .set(
            "#wgrn",
            {
              opacity: 1,
            },
            3.05,
          )
          .to(
            "#okb",
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: "back.out(2.2)",
            },
            3.1,
          )
          .to(
            "#okb",
            {
              opacity: 0,
              duration: 0.3,
            },
            6.9,
          )
          .set(
            "#wred",
            {
              opacity: 1,
            },
            7.2,
          )
          .set(
            "#wgrn",
            {
              opacity: 0.2,
            },
            7.2,
          );
        deck.loops.push(m);
      };
      const live = () => {
        gsap.set(mute, {
          filter: LIVE_F,
        });
        gsap.set(steps, {
          opacity: 1,
        });
        gsap.set("#wlch", {
          display: "none",
        });
        gsap.set("#wstamp", {
          opacity: 1,
          scale: 1,
          rotation: 0,
        });
      };
      /* the initiative waits for its launch: the scene is muted and the truck is parked under the camera until the button is pressed */
      const idle = () => {
        sc.dataset.l = "";
        gsap.set(mute, {
          filter: MUTE_F,
        });
        gsap.set("#wlch", {
          display: "",
          opacity: 1,
        });
        gsap.set("#wlb", {
          scale: 1,
          opacity: 1,
        });
        gsap.set(".wlt", {
          opacity: 1,
          y: 0,
        });
        gsap.set($$(".wrb", sc), {
          rotation: 0,
          y: 0,
          scaleX: 1,
          opacity: 1,
        });
        gsap.set("#wbA", {
          rotation: -13,
          svgOrigin: "32 32",
        });
        gsap.set("#wbB", {
          rotation: 13,
          svgOrigin: "32 32",
        });
        gsap.set("#wsh", {
          scale: 0,
          opacity: 0,
        });
        gsap.set($$(".wsk", sc), {
          opacity: 0,
          "--d": "0px",
        });
        gsap.set("#wstamp", {
          opacity: 0,
        });
        gsap.set("#trk", {
          x: 720,
        });
        deck.loop("#wbA", {
          rotation: -5,
          svgOrigin: "32 32",
          duration: 0.9,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        deck.loop("#wbB", {
          rotation: 5,
          svgOrigin: "32 32",
          duration: 0.9,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        deck.loop("#wlb", {
          boxShadow: "0 0 0 18px rgba(227,198,74,0), 0 0 60px 6px rgba(227,198,74,.45)",
          duration: 1.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      };
      const launch = () => {
        if (sc.dataset.l) return;
        sc.dataset.l = 1;
        const L = gsap.timeline();
        deck.loops.push(L);
        gsap.killTweensOf("#wbA,#wbB,#wlb");
        L.to(
          "#wbA,#wbB",
          {
            rotation: 0,
            svgOrigin: "32 32",
            duration: 0.16,
            ease: "power2.in",
          },
          0,
        )
          .to(
            "#wlb",
            {
              scale: 0.9,
              duration: 0.16,
              ease: "power2.in",
            },
            0,
          )
          .to(
            ".wrb.l",
            {
              rotation: 22,
              y: 60,
              scaleX: 0.93,
              opacity: 0,
              transformOrigin: "0% 50%",
              duration: 1,
              ease: "power2.in",
            },
            0.16,
          )
          .to(
            ".wrb.r",
            {
              rotation: -22,
              y: 60,
              scaleX: 0.93,
              opacity: 0,
              transformOrigin: "100% 50%",
              duration: 1,
              ease: "power2.in",
            },
            0.16,
          )
          .to(
            "#wlb",
            {
              scale: 1.35,
              opacity: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            0.16,
          )
          .to(
            ".wlt",
            {
              opacity: 0,
              y: 10,
              duration: 0.3,
            },
            0.16,
          )
          .fromTo(
            "#wsh",
            {
              scale: 0,
              opacity: 0.9,
            },
            {
              scale: 1,
              opacity: 0,
              duration: 1.5,
              ease: "power2.out",
            },
            0.2,
          )
          .fromTo(
            $$(".wsk", sc),
            {
              "--d": "40px",
              opacity: 1,
            },
            {
              "--d": (i) => 260 + (i % 3) * 110 + "px",
              opacity: 0,
              duration: 1.1,
              ease: "power3.out",
              stagger: {
                each: 0.012,
                from: "random",
              },
            },
            0.2,
          )
          .to(
            mute,
            {
              filter: LIVE_F,
              duration: 1.2,
              ease: "power2.out",
            },
            0.3,
          )
          .set(
            "#wlch",
            {
              display: "none",
            },
            2.3,
          )
          .fromTo(
            "#wstamp",
            {
              opacity: 0,
              scale: 2.4,
              rotation: -14,
              svgOrigin: "219 44",
            },
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.5,
              ease: "back.out(1.7)",
            },
            1.25,
          )
          .fromTo(
            steps,
            {
              opacity: 0.35,
              y: 8,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.22,
              ease: "back.out(1.8)",
            },
            1,
          )
          .to(
            "#wbeam",
            {
              opacity: 0.55,
              duration: 0.2,
            },
            1,
          )
          .to(
            "#wbeam",
            {
              opacity: 0.2,
              duration: 0.14,
              yoyo: true,
              repeat: 7,
            },
            1.2,
          )
          .to(
            "#wbeam",
            {
              opacity: 0,
              duration: 0.3,
            },
            2.55,
          )
          .to(
            "#wperm",
            {
              opacity: 1,
              scale: 1,
              duration: 0.45,
              ease: "back.out(1.6)",
            },
            1.1,
          )
          .fromTo(
            "#wscan",
            {
              y: 0,
            },
            {
              y: 209,
              duration: 1,
              ease: "sine.inOut",
            },
            1.55,
          )
          .to(
            "#wperm",
            {
              opacity: 0,
              scale: 0.2,
              duration: 0.3,
              ease: "power2.in",
            },
            2.7,
          )
          .set(
            "#wred",
            {
              opacity: 0.2,
            },
            2.8,
          )
          .set(
            "#wgrn",
            {
              opacity: 1,
            },
            2.8,
          )
          .to(
            "#okb",
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: "back.out(2.2)",
            },
            2.85,
          )
          .add(run, 2.8)
          .to(
            "#trk",
            {
              x: -300,
              duration: 5.6,
              ease: "power1.in",
            },
            2.8,
          )
          .to(
            "#okb",
            {
              opacity: 0,
              duration: 0.3,
            },
            7.9,
          )
          .set(
            "#wred",
            {
              opacity: 1,
            },
            8.2,
          )
          .set(
            "#wgrn",
            {
              opacity: 0.2,
            },
            8.2,
          )
          .add(cycle, 8.5);
      };
      if (!sc.dataset.lb) {
        sc.dataset.lb = 1;
        $("#wlb").addEventListener("click", () => sc._launch());
        $("#wstamp").addEventListener("click", () => sc._reset());
      }
      sc._launch = launch;
      sc._reset = () => {
        deck.loops.forEach((t) => t.kill && t.kill());
        gsap.set("#okb", {
          opacity: 0,
          y: 10,
        });
        gsap.set("#wbeam", {
          opacity: 0,
        });
        gsap.set("#wperm", {
          opacity: 0,
          scale: 0.2,
        });
        gsap.set("#wred", {
          opacity: 1,
        });
        gsap.set("#wgrn", {
          opacity: 0.2,
        });
        gsap.set(steps, {
          opacity: 1,
          y: 0,
        });
        idle();
      };
      if (still) {
        live();
        gsap.set("#trk", {
          x: 700,
        });
        gsap.set("#okb", {
          opacity: 1,
          y: 0,
        });
        return;
      }
      if (sc.dataset.l) {
        live();
        run();
        gsap.delayedCall(0.9, cycle);
      } else idle();
    },
  };
});
