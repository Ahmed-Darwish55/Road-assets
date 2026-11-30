import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "@/lib/motion";
import { FRAME, GATES, MAIN, RAMP, advance, fleet, tripClock } from "./road";

const COLORS = { ground: 0x1c2623, shoulder: 0x3a4541, road: 0x59625f, gold: 0xe3c64a, car: 0xeef2f0, glass: 0x27312e, primary: 0x4d7f71, white: 0xffffff };

/** Samples an SVG path into points on the ground plane (x right, z towards the viewer). `flip` mirrors it for LTR. */
function sample(d: string, flip: number, steps = 140) {
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", d);
  const L = p.getTotalLength();
  const pts = Array.from({ length: steps + 1 }, (_, i) => { const q = p.getPointAtLength((L * i) / steps); return new THREE.Vector3(flip * (q.x - FRAME.w / 2), 0, q.y - FRAME.h / 2); });
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  return curve;
}

/** A flat ribbon of the given width following the curve. */
function ribbon(curve: THREE.Curve<THREE.Vector3>, width: number, y: number, color: number, segs = 160) {
  const pos: number[] = [], idx: number[] = [], up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= segs; i++) {
    const c = curve.getPointAt(i / segs), side = new THREE.Vector3().crossVectors(curve.getTangentAt(i / segs), up).normalize().multiplyScalar(width / 2);
    pos.push(c.x - side.x, y, c.z - side.z, c.x + side.x, y, c.z + side.z);
    if (i < segs) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide }));
}

function label(text: string) {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const x = c.getContext("2d")!;
  x.fillStyle = "#4D7F71"; x.beginPath(); x.arc(64, 64, 54, 0, Math.PI * 2); x.fill();
  x.lineWidth = 8; x.strokeStyle = "#fff"; x.stroke();
  x.fillStyle = "#fff"; x.font = "800 62px 'IBM Plex Mono', monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 64, 68);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
  s.scale.set(34, 34, 1);
  return s;
}

interface Props { rtl: boolean; still: boolean; onClock: (text: string) => void; onFail: () => void }

/** The hero in 3D: the same road, cars and counting stations, seen from above the shoulder. */
export default function HeroScene3D({ rtl, still, onClock, onFail }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { onFail(); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(COLORS.ground, 760, 1500);
    const camera = new THREE.PerspectiveCamera(32, 1, 10, 3000);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x1c2623, 1.5));
    const sun = new THREE.DirectionalLight(0xfff2cf, 1.6); sun.position.set(-200, 400, 150); scene.add(sun);

    const flip = rtl ? 1 : -1;
    const roads = { main: sample(MAIN, flip), ramp: sample(RAMP, flip) };
    const world = new THREE.Group(); scene.add(world);
    const dashes: { mesh: THREE.InstancedMesh; curve: THREE.Curve<THREE.Vector3>; n: number }[] = [];
    (["ramp", "main"] as const).forEach((k, layer) => {
      const curve = roads[k], y = layer * 0.6;
      world.add(ribbon(curve, 58, y, COLORS.shoulder), ribbon(curve, 48, y + 0.2, COLORS.road));
      const n = Math.round(curve.getLength() / 34);
      const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(18, 0.3, 2.6), new THREE.MeshBasicMaterial({ color: COLORS.gold }), n);
      world.add(mesh); dashes.push({ mesh, curve, n });
    });
    const dummy = new THREE.Object3D();
    const layDashes = (shift: number) => dashes.forEach(({ mesh, curve, n }, layer) => {
      for (let i = 0; i < n; i++) {
        const u = ((i + shift) / n) % 1, p = curve.getPointAt(u), t = curve.getTangentAt(u);
        dummy.position.set(p.x, layer * 0.6 + 0.5, p.z); dummy.rotation.set(0, -Math.atan2(t.z, t.x), 0); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    });

    // Cars: a body and a cabin, sharing geometry.
    const body = new THREE.BoxGeometry(18, 5, 9), cabin = new THREE.BoxGeometry(8, 3.4, 7.4);
    const glass = new THREE.MeshStandardMaterial({ color: COLORS.glass, roughness: 0.3 });
    const cars = fleet();
    const carMeshes = cars.map((c) => {
      const g = new THREE.Group();
      const b = new THREE.Mesh(body, new THREE.MeshStandardMaterial({ color: c.probe ? COLORS.gold : COLORS.car, roughness: 0.5, emissive: c.probe ? COLORS.gold : 0x000000, emissiveIntensity: c.probe ? 0.35 : 0 }));
      b.position.y = 3.6; const top = new THREE.Mesh(cabin, glass); top.position.set(-1, 7.6, 0);
      g.add(b, top); world.add(g); return g;
    });
    const up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3();
    const placeCars = () => cars.forEach((c, i) => {
      const curve = roads[c.road], p = curve.getPointAt(c.f), t = curve.getTangentAt(c.f);
      side.crossVectors(t, up).normalize().multiplyScalar(c.lane * flip);
      carMeshes[i].position.set(p.x + side.x, c.road === "main" ? 0.8 : 0.2, p.z + side.z);
      carMeshes[i].rotation.y = -Math.atan2(t.z, t.x) + (c.v < 0 ? Math.PI : 0);
    });

    // Counting stations: a gantry across the road, with its letter above.
    const post = new THREE.MeshStandardMaterial({ color: COLORS.white, roughness: 0.6 });
    const gates = GATES.map((g) => {
      const p = roads.main.getPointAt(g.at), t = roads.main.getTangentAt(g.at), grp = new THREE.Group();
      const beam = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 76), post); beam.position.y = 30;
      const l = new THREE.Mesh(new THREE.BoxGeometry(3, 30, 3), post), r = l.clone(); l.position.set(0, 15, -37); r.position.set(0, 15, 37);
      const ring = new THREE.Mesh(new THREE.RingGeometry(13, 15, 40), new THREE.MeshBasicMaterial({ color: COLORS.gold, transparent: true, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(0, 1.6, -52);
      const tag = label(g.name); tag.position.set(0, 26, -52);
      grp.add(beam, l, r, ring, tag); grp.position.set(p.x, 0, p.z); grp.rotation.y = -Math.atan2(t.z, t.x);
      world.add(grp); return { grp, ring };
    });

    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      // Pull back on narrow screens so the road still crosses the whole frame.
      const d = 640 * Math.max(1, 1.75 / camera.aspect);
      camera.position.set(flip * -60, d * 0.78, d * 0.74 + 40); camera.lookAt(flip * 10, 0, 40); camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(() => { fit(); renderer.render(scene, camera); }); ro.observe(el);
    fit(); layDashes(0); placeCars(); onClock(tripClock(still ? GATES[1].at : 0));

    let raf = 0, last = performance.now(), visible = true, shift = 0;
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
      onClock(tripClock(advance(cars, dt))); placeCars();
      shift = (shift + dt * 0.9) % 1; layDashes(shift);
      const pulse = (now / 2400) % 1; gates.forEach(({ ring }) => { ring.scale.setScalar(1 + pulse * 0.9); (ring.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - pulse); });
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(frame);
    };
    const run = (on: boolean) => { visible = on; if (on && !raf && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    // Render only while the hero is on screen and the tab is in front.
    const io = new IntersectionObserver(([e]) => run(e.isIntersecting && !document.hidden)); io.observe(el);
    const onVis = () => run(!document.hidden); document.addEventListener("visibilitychange", onVis);

    let intro: gsap.core.Timeline | undefined;
    if (still) renderer.render(scene, camera);
    else {
      // The road rises into place, then the stations and cars arrive.
      intro = gsap.timeline()
        .from(world.position, { y: -60, duration: 1.4, ease: "power3.out" }, 0)
        .from(renderer.domElement, { opacity: 0, duration: 0.9, ease: "power2.out" }, 0)
        .from(gates.map((g) => g.grp.scale), { x: 0.01, y: 0.01, z: 0.01, duration: 0.7, stagger: 0.25, ease: "back.out(1.7)" }, 0.9)
        .from(carMeshes.map((m) => m.scale), { x: 0.01, y: 0.01, z: 0.01, duration: 0.5, stagger: 0.05, ease: "back.out(2)" }, 1.1);
    }

    return () => {
      cancelAnimationFrame(raf); intro?.kill(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        const m = o as THREE.Mesh; m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((x) => { (x as THREE.SpriteMaterial).map?.dispose(); x.dispose(); });
      });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [rtl, still, onClock, onFail]);

  return <div ref={host} className="scene3d" />;
}
