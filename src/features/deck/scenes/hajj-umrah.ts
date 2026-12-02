// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «hajj-umrah» — الحج والعمرة… والمركز في يد الميدان
 * Reads from the project JSON: fieldAppFeatures, hajjEntities
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, ic } = deck;
  const { fieldAppFeatures, hajjEntities } = deck.data;
  /* 24 hajj + field · v92: a night map. Highways run in from every side to the holy site; the part outside the urban boundary — the Authority's part — is lit and watched. Same words as before */
  const HJR = [
    "M760 52C668 74 596 150 470 235",
    "M760 392C676 366 588 304 470 235",
    "M236 0C292 96 376 164 470 235",
    "M0 262C150 236 318 252 470 235",
    "M318 470C352 398 408 322 470 235",
  ];
  const HJN = [
    [640, 113],
    [632, 331],
    [330, 123],
    [196, 244],
    [378, 372],
  ];
  return {
    html: `<div class="hj3">
 <div class="hjT">
  <div><h3 data-in>تكاملات جاهزية الحج والعمرة</h3><p class="lead" data-in>غرفة عمليات للطرق التي يسلكها ضيوف الرحمن خارج النطاق العمراني.</p>
   <ol class="hjO">${hajjEntities.map((e, i) => `<li class="rise"><b>${i + 1}</b>${e}</li>`).join("")}</ol></div>
  <i class="hjhr"></i>
  <div><h3 data-in>تطبيق ميداني على أجهزة الاتصال</h3><ul class="hjF">${fieldAppFeatures.map((f, k) => `<li class="rise"><i>${ic(["pin", "route", "cam", "tasks", "clip"][k])}</i>${f}</li>`).join("")}</ul></div>
 </div>
 <div class="hjV" id="hjV"><svg id="hjS" viewBox="0 0 760 470" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <radialGradient id="hjHalo"><stop offset="0" stop-color="#e3c64a" stop-opacity=".5"/><stop offset=".45" stop-color="#e3c64a" stop-opacity=".12"/><stop offset="1" stop-color="#e3c64a" stop-opacity="0"/></radialGradient>
    <radialGradient id="hjFade" cx="470" cy="235" r="420" gradientUnits="userSpaceOnUse"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="hjOut" maskUnits="userSpaceOnUse" x="0" y="0" width="760" height="470"><rect width="760" height="470" fill="url(#hjFade)"/><circle cx="470" cy="235" r="120" fill="#000"/></mask>
    <clipPath id="hjIn"><circle cx="470" cy="235" r="120"/></clipPath>
    <filter id="hjGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>
   <g class="hjtopo">${[60, 104, 150, 198, 248, 300, 356].map((r, i) => `<ellipse cx="${470 - i * 9}" cy="${235 + i * 4}" rx="${r * 1.5}" ry="${r}" transform="rotate(${-14 + i * 3} 470 235)"/>`).join("")}</g>
   <g clip-path="url(#hjIn)">${HJR.map((d) => `<path class="hjri" d="${d}"/>`).join("")}</g>
   <g mask="url(#hjOut)">${HJR.map((d) => `<path class="hjrg" d="${d}" filter="url(#hjGlow)"/>`).join("")}${HJR.map((d) => `<path class="hjre" d="${d}"/><path class="hjrc" d="${d}"/><path class="hjrd" d="${d}"/>`).join("")}${HJR.map((d, i) => `<path class="hjfl" data-i="${i}" d="${d}"/><path class="hjfl b" data-i="${i}" d="${d}"/>`).join("")}</g>
   <circle id="hjUrb" cx="470" cy="235" r="120" pathLength="1"/><path id="hjUrbP" d="M388 150A118 118 0 0 1 552 150" fill="none"/><text class="hjcap"><textPath href="#hjUrbP" startOffset="50%" text-anchor="middle">النطاق العمراني</textPath></text>
   <circle cx="470" cy="235" r="96" fill="url(#hjHalo)" id="hjHl"/>
   <g transform="translate(470 235) scale(1.32) translate(-470 -235)"><g id="hjRos"><path d="M470 157L525 180L548 235L525 290L470 313L415 290L392 235L415 180Z"/><path d="M470 157L548 235L470 313L392 235Z"/><path d="M415 180H525V290H415Z"/></g></g>
   <g id="hjTw">${[66, 80, 94].map((r, i) => `<circle class="hjtw t${i}" cx="470" cy="235" r="${r}"/>`).join("")}</g>
   <g id="hjK"><g transform="translate(470 232) scale(1.55) translate(-470 -230)"><path d="M470 197L498 211L470 225L442 211Z" fill="#232a27"/><path d="M442 211L470 225V263L442 249Z" fill="#0b0f0d"/><path d="M470 225L498 211V249L470 263Z" fill="#141917"/>
    <path d="M442 220L470 234V240.500L442 226.500Z" fill="#e3c64a"/><path d="M470 234L498 220V226.500L470 240.500Z" fill="#b99c16"/><path d="M480 258V242L487 238.500V254.500Z" fill="#e3c64a"/>
    <path d="M470 197L498 211V249L470 263L442 249V211ZM442 211L470 225L498 211M470 225V263" fill="none" stroke="#e3c64a" stroke-width=".8" stroke-linejoin="round" stroke-opacity=".85"/></g></g>
   ${HJN.map((q) => `<g class="hjnd" transform="translate(${q[0]} ${q[1]})"><circle class="pl" r="9"/><circle r="9" class="rg"/><circle r="3.4" class="ct"/></g>`).join("")}
  </svg><canvas id="hj3d"></canvas><div class="hjL"><span><i class="l1"></i>الطرق التي يسلكها ضيوف الرحمن</span></div></div></div>`,
    on: (tl, sc) => {
      const box = $("#hjV", sc),
        cv = $("#hj3d", sc),
        g = $("#hjS", sc);
      /* fallback while three.js is not there: the flat night map */
      const flat = () => {
        const rs = $$(".hjre,.hjrc,.hjrg,.hjri", g),
          fl = $$(".hjfl", g);
        rs.forEach((p) => {
          const L = p.getTotalLength();
          gsap.set(p, {
            strokeDasharray: L,
            strokeDashoffset: 0,
          });
        });
        fl.forEach((p) => {
          const L = p.getTotalLength();
          gsap.set(p, {
            strokeDasharray: `30 ${L}`,
          });
          deck.loop(p, {
            strokeDashoffset: -L,
            duration: 4,
            ease: "none",
            repeat: -1,
          });
        });
      };
      const start = () => {
        if (!window.THREE) {
          flat();
          return;
        }
        box.classList.add("gl");
        const T = THREE;
        if (!box._3) {
          const W = box.offsetWidth,
            H = box.offsetHeight,
            R = new T.WebGLRenderer({
              canvas: cv,
              alpha: true,
              antialias: true,
            });
          R.setPixelRatio(Math.min(2, devicePixelRatio * 1.5));
          R.setSize(W, H, false);
          R.outputEncoding = T.sRGBEncoding;
          R.toneMapping = T.ACESFilmicToneMapping;
          R.toneMappingExposure = 1.3;
          const S3 = new T.Scene();
          S3.fog = new T.FogExp2(0x0c1412, 0.0034);
          const cam = new T.PerspectiveCamera(34, W / H, 1, 900);
          S3.add(new T.AmbientLight(0x9fb4c8, 0.32));
          const moon = new T.DirectionalLight(0xcfe0ff, 0.38);
          moon.position.set(-60, 120, 40);
          S3.add(moon);
          const lamp = new T.PointLight(0xffe2a0, 3.4, 125, 1.3);
          lamp.position.set(0, 40, 0);
          S3.add(lamp);
          const rimL = new T.PointLight(0xffd27a, 1.5, 90, 1.4);
          rimL.position.set(0, 9, 0);
          S3.add(rimL);
          const M = (c, o = {}) =>
            new T.MeshStandardMaterial(
              Object.assign(
                {
                  color: c,
                  roughness: 0.85,
                  metalness: 0,
                },
                o,
              ),
            );
          /* ground, court and mataf */
          const ground = new T.Mesh(
            new T.CircleGeometry(700, 64),
            M(0x0d1613, {
              roughness: 1,
            }),
          );
          ground.rotation.x = -Math.PI / 2;
          S3.add(ground);
          const court = new T.Mesh(new T.CircleGeometry(41, 96), M(0xb9b4a4));
          court.rotation.x = -Math.PI / 2;
          court.position.y = 0.05;
          S3.add(court);
          const mataf = new T.Mesh(
            new T.CircleGeometry(27, 96),
            M(0xf7f4ea, {
              emissive: 0x6a6240,
              emissiveIntensity: 0.55,
            }),
          );
          mataf.rotation.x = -Math.PI / 2;
          mataf.position.y = 0.1;
          S3.add(mataf);
          for (const r of [9, 14, 19, 24]) {
            const ln = new T.Mesh(
              new T.RingGeometry(r, r + 0.26, 96),
              new T.MeshBasicMaterial({
                color: 0xe3c64a,
                transparent: true,
                opacity: 0.75,
                side: T.DoubleSide,
              }),
            );
            ln.rotation.x = -Math.PI / 2;
            ln.position.y = 0.14;
            S3.add(ln);
          }
          /* the Kaaba */
          const K = new T.Group(),
            kb = new T.Mesh(
              new T.BoxGeometry(7, 8.6, 7.6),
              M(0x0b0b0c, {
                roughness: 0.6,
              }),
            );
          kb.position.y = 4.5;
          K.add(kb);
          const band = new T.Mesh(
            new T.BoxGeometry(7.06, 1.1, 7.66),
            M(0xe3c64a, {
              emissive: 0xb9930f,
              emissiveIntensity: 0.7,
              metalness: 0.6,
              roughness: 0.35,
            }),
          );
          band.position.y = 6.5;
          K.add(band);
          const door = new T.Mesh(
            new T.BoxGeometry(1.3, 2.6, 0.1),
            M(0xe3c64a, {
              emissive: 0xb9930f,
              emissiveIntensity: 0.8,
              metalness: 0.7,
              roughness: 0.3,
            }),
          );
          door.position.set(1.3, 2.9, 3.82);
          K.add(door);
          const base = new T.Mesh(new T.BoxGeometry(7.5, 0.5, 8.1), M(0xd9d4c4));
          base.position.y = 0.3;
          K.add(base);
          K.rotation.y = 0.5;
          S3.add(K);
          /* the arcades around the court, and the minarets */
          const wall = (r, h, y, c, em) => {
            const w = new T.Mesh(
              new T.CylinderGeometry(r, r, h, 120, 1, true),
              M(c, {
                side: T.DoubleSide,
                emissive: em || 0,
                emissiveIntensity: 0.5,
              }),
            );
            w.position.y = y;
            S3.add(w);
            return w;
          };
          wall(42, 1.6, 6.2, 0xd8d2c0, 0x4a3f1c);
          wall(47, 1.6, 11, 0xd8d2c0, 0x4a3f1c);
          wall(47.2, 9.4, 4.7, 0xb7b09c, 0x2a2412);
          const roof = new T.Mesh(
            new T.RingGeometry(42, 47, 120),
            M(0xc9c4b4, {
              side: T.DoubleSide,
            }),
          );
          roof.rotation.x = -Math.PI / 2;
          roof.position.y = 7;
          S3.add(roof);
          const pg = new T.BoxGeometry(0.7, 5.6, 0.7),
            pil = new T.InstancedMesh(
              pg,
              M(0xe6e1d2, {
                emissive: 0x6b5a24,
                emissiveIntensity: 0.45,
              }),
              96,
            ),
            d = new T.Object3D();
          for (let i = 0; i < 96; i++) {
            const a = (i / 96) * Math.PI * 2;
            d.position.set(Math.cos(a) * 42, 2.8, Math.sin(a) * 42);
            d.rotation.y = -a;
            d.updateMatrix();
            pil.setMatrixAt(i, d.matrix);
          }
          S3.add(pil);
          for (let i = 0; i < 7; i++) {
            const a = (i / 7) * Math.PI * 2 + 0.3,
              mn = new T.Group(),
              sh = new T.Mesh(
                new T.CylinderGeometry(0.75, 1.15, 27, 16),
                M(0xe9e4d6, {
                  emissive: 0x574a20,
                  emissiveIntensity: 0.35,
                }),
              );
            sh.position.y = 13.5;
            mn.add(sh);
            for (const y of [16, 22]) {
              const bl = new T.Mesh(
                new T.CylinderGeometry(1.7, 1.4, 0.8, 16),
                M(0xe9e4d6, {
                  emissive: 0x8a7428,
                  emissiveIntensity: 0.7,
                }),
              );
              bl.position.y = y;
              mn.add(bl);
            }
            const cap = new T.Mesh(
              new T.ConeGeometry(0.95, 4.2, 16),
              M(0xe3c64a, {
                emissive: 0xb9930f,
                emissiveIntensity: 0.8,
                metalness: 0.5,
                roughness: 0.4,
              }),
            );
            cap.position.y = 29;
            mn.add(cap);
            mn.position.set(Math.cos(a) * 49.5, 0, Math.sin(a) * 49.5);
            S3.add(mn);
          }
          /* the pilgrims: a slow river of people turning round the Kaaba */
          const N = 2400,
            pm = new T.InstancedMesh(
              new T.CylinderGeometry(0.17, 0.24, 0.95, 6),
              new T.MeshStandardMaterial({
                roughness: 0.9,
              }),
              N,
            ),
            P = [];
          let seed = 9;
          const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
            col = new T.Color();
          for (let i = 0; i < N; i++) {
            const r = 6.4 + Math.pow(rnd(), 0.8) * 19.5;
            P.push({
              r,
              a: rnd() * Math.PI * 2,
              w: ((0.5 + rnd() * 0.25) * 5.2) / r,
            });
            col.setHex(rnd() < 0.8 ? 0xf6f3e8 : rnd() < 0.5 ? 0x23302c : 0x8a6f4a);
            pm.setColorAt(i, col);
          }
          S3.add(pm);
          /* the roads that bring them: five highways running in, with their traffic */
          const RD = [0.35, 1.5, 2.75, 3.9, 5.2].map((a0, k) => {
            const pts = [];
            for (let j = 0; j <= 6; j++) {
              const r = 54 + j * 58,
                a = a0 + Math.sin(j * 0.9 + k) * 0.07;
              pts.push(new T.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
            }
            return new T.CatmullRomCurve3(pts);
          });
          const ribbon = (cv, w, y, mat) => {
            const n = 90,
              pos = [],
              idx = [];
            for (let i = 0; i <= n; i++) {
              const p = cv.getPoint(i / n),
                t = cv.getTangent(i / n),
                nx = -t.z,
                nz = t.x;
              pos.push(p.x + (nx * w) / 2, y, p.z + (nz * w) / 2, p.x - (nx * w) / 2, y, p.z - (nz * w) / 2);
              if (i < n) {
                const k = i * 2;
                idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
              }
            }
            const ge = new T.BufferGeometry();
            ge.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
            ge.setIndex(idx);
            ge.computeVertexNormals();
            const m = new T.Mesh(ge, mat);
            S3.add(m);
            return m;
          };
          const asph = new T.MeshBasicMaterial({
              color: 0x1b2421,
              side: T.DoubleSide,
            }),
            edge = new T.MeshBasicMaterial({
              color: 0xe3c64a,
              side: T.DoubleSide,
            }),
            mid = new T.MeshBasicMaterial({
              color: 0xf3f1e8,
              transparent: true,
              opacity: 0.9,
              side: T.DoubleSide,
            });
          RD.forEach((c) => {
            ribbon(c, 11.6, 0.12, edge);
            ribbon(c, 10.4, 0.16, asph);
            ribbon(c, 0.34, 0.2, mid);
          });
          const NC = 170,
            cars = new T.InstancedMesh(
              new T.SphereGeometry(0.85, 8, 8),
              new T.MeshBasicMaterial({
                color: 0xfff3c0,
              }),
              NC,
            ),
            Cs = [];
          for (let i = 0; i < NC; i++)
            Cs.push({
              c: RD[i % 5],
              t: rnd(),
              v: 0.02 + rnd() * 0.018,
              o: i % 2 ? 2.4 : -2.4,
            });
          S3.add(cars);
          const halo = new T.Mesh(
            new T.CircleGeometry(78, 64),
            new T.MeshBasicMaterial({
              color: 0xe3c64a,
              transparent: true,
              opacity: 0.09,
            }),
          );
          halo.rotation.x = -Math.PI / 2;
          halo.position.y = 0.03;
          S3.add(halo);
          box._3 = {
            R,
            S3,
            cam,
            pm,
            P,
            cars,
            Cs,
            d,
            yaw: {
              v: -0.5,
            },
            dolly: {
              v: 1.9,
            },
          };
        }
        const o = box._3,
          d = o.d;
        let run = true,
          last = performance.now();
        /* the camera comes down out of the sky to its angle, then drifts slowly */
        gsap.fromTo(
          o.dolly,
          {
            v: 2.6,
          },
          {
            v: 1,
            duration: 3.2,
            ease: "power3.out",
          },
        );
        gsap.fromTo(
          o.yaw,
          {
            v: -1.5,
          },
          {
            v: -0.42,
            duration: 3.2,
            ease: "power3.out",
            onComplete: () =>
              deck.loop(o.yaw, {
                v: 0.42,
                duration: 26,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
              }),
          },
        );
        const frame = (now) => {
          if (!run) return;
          const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
          last = now;
          o.P.forEach((p, i) => {
            p.a -= p.w * dt;
            d.position.set(Math.cos(p.a) * p.r, 0.6, Math.sin(p.a) * p.r);
            d.rotation.set(0, 0, 0);
            d.updateMatrix();
            o.pm.setMatrixAt(i, d.matrix);
          });
          o.pm.instanceMatrix.needsUpdate = true;
          o.Cs.forEach((c, i) => {
            c.t += (c.o > 0 ? -1 : 1) * c.v * dt;
            if (c.t < 0) c.t += 1;
            if (c.t > 1) c.t -= 1;
            const p = c.c.getPoint(c.t),
              t = c.c.getTangent(c.t);
            d.position.set(p.x - t.z * c.o, 0.6, p.z + t.x * c.o);
            d.updateMatrix();
            o.cars.setMatrixAt(i, d.matrix);
          });
          o.cars.instanceMatrix.needsUpdate = true;
          const k = o.dolly.v,
            y = o.yaw.v;
          o.cam.position.set(Math.sin(y) * 150 * k, 70 * k, Math.cos(y) * 150 * k);
          o.cam.lookAt(0, -2, 0);
          o.R.render(o.S3, o.cam);
          deck.requestAnimationFrame(frame);
        };
        deck.requestAnimationFrame(frame);
        deck.loops.push({
          kill() {
            run = false;
          },
        });
        gsap.fromTo(
          cv,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 1.2,
          },
        );
      };
      if (window.THREE) start();
      else {
        flat();
        if (!window.__3l) {
          window.__3l = 1;
          const sp = document.createElement("script");
          sp.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
          sp.onload = () => {
            if (sc.classList.contains("on")) start();
          };
          document.head.appendChild(sp);
        }
      }
      tl.from(
        ".hjL",
        {
          opacity: 0,
          duration: 0.8,
        },
        2.4,
      );
    },
  };
});
