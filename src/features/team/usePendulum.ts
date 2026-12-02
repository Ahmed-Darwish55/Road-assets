import { useEffect, useRef, type PointerEvent, type RefObject } from "react";
import { gsap, still } from "@/lib/motion";

interface Point { x: number; y: number }
interface Body extends Point { px: number; py: number }
interface Drag extends Point { ox: number; oy: number; sx: number; sy: number; moved: number }
interface Sim { h: Body; c: Body; drag: Drag | null; yaw: number; pitch: number; flip: { a: number }; draw: () => void }

/** Rest position of the hook, rope length and card arm, in the stage's 400-wide frame. */
export const REST = { x: 200, y: 404 }, ROPE = 152, ARM = 205;

interface Refs {
  stage: RefObject<HTMLDivElement>; hang: RefObject<HTMLDivElement>; card: RefObject<HTMLDivElement>;
  /** The two straps, each drawn twice (ribbon and print). */
  straps: RefObject<SVGPathElement>[];
}

/**
 * A card hanging from two neck straps as a real pendulum (Verlet integration):
 * grab it and it follows the hand, let go and it swings. A click flips it.
 */
export function usePendulum(refs: Refs, neck: { left: Point; right: Point }, resetKey: string) {
  const sim = useRef<Sim | null>(null);

  const flip = () => {
    const s = sim.current; if (!s) return;
    const next = Math.round(s.flip.a / 180) * 180 + 180;
    if (still) { s.flip.a = next; s.draw(); } else gsap.to(s.flip, { a: next, duration: 0.95, ease: "back.out(1.5)", overwrite: true });
  };

  useEffect(() => {
    const A = { x: 200, y: REST.y - ROPE };
    const s: Sim = { h: { x: 96, y: 300, px: 90, py: 296 }, c: { x: -20, y: 420, px: -24, py: 418 }, drag: null, yaw: 0, pitch: 0, flip: { a: 0 }, draw: () => {} };
    if (still) { s.h = { x: REST.x, y: REST.y, px: REST.x, py: REST.y }; s.c = { x: REST.x, y: REST.y + ARM, px: REST.x, py: REST.y + ARM }; }
    const strap = (n: Point, h: Point) => { const d = Math.hypot(h.x - n.x, h.y - n.y), slack = Math.max(0, ROPE + 6 - d); return `M${n.x} ${n.y} Q${(n.x + h.x) / 2 + (n.x < 200 ? -1 : 1) * slack * 0.35} ${(n.y + h.y) / 2 + slack * 0.6} ${h.x} ${h.y}`; };
    const [sL, pL, sR, pR] = refs.straps;
    s.draw = () => {
      const { h, c } = s, rot = (-Math.atan2(c.x - h.x, c.y - h.y) * 180) / Math.PI;
      refs.hang.current!.style.transform = `translate(${(h.x - REST.x).toFixed(2)}px,${(h.y - REST.y).toFixed(2)}px) rotate(${rot.toFixed(2)}deg)`;
      refs.card.current!.style.transform = `rotateX(${s.pitch.toFixed(2)}deg) rotateY(${(s.flip.a + s.yaw).toFixed(2)}deg)`;
      const dl = strap(neck.left, h), dr = strap(neck.right, h);
      sL.current!.setAttribute("d", dl); pL.current!.setAttribute("d", dl); sR.current!.setAttribute("d", dr); pR.current!.setAttribute("d", dr);
    };
    const tick = () => {
      for (const p of [s.h, s.c]) { const vx = (p.x - p.px) * 0.986, vy = (p.y - p.py) * 0.986; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + 0.62; }
      if (s.drag) { s.h.x = s.drag.x; s.h.y = s.drag.y; }
      for (let k = 0; k < 6; k++) {
        let dx = s.h.x - A.x, dy = s.h.y - A.y, d = Math.hypot(dx, dy) || 1;
        if (d > ROPE) { s.h.x = A.x + (dx / d) * ROPE; s.h.y = A.y + (dy / d) * ROPE; }
        dx = s.c.x - s.h.x; dy = s.c.y - s.h.y; d = Math.hypot(dx, dy) || 1; const f = (d - ARM) / d;
        if (s.drag) { s.c.x -= dx * f; s.c.y -= dy * f; } else { s.h.x += dx * f * 0.55; s.h.y += dy * f * 0.55; s.c.x -= dx * f * 0.45; s.c.y -= dy * f * 0.45; }
      }
      const vx = s.c.x - s.c.px, vy = s.c.y - s.c.py;
      s.yaw += (Math.max(-42, Math.min(42, vx * 3.2)) - s.yaw) * 0.14; s.pitch += (Math.max(-16, Math.min(16, -vy * 1.6)) - s.pitch) * 0.14;
      s.draw();
    };
    sim.current = s; s.draw();
    if (still) return;
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); gsap.killTweensOf(s.flip); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  const point = (e: PointerEvent) => { const r = refs.stage.current!.getBoundingClientRect(), k = 400 / r.width; return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k }; };
  const release = () => { const s = sim.current!, d = s.drag; s.drag = null; if (d && d.moved < 6) flip(); };
  const handlers = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => { const p = point(e), s = sim.current!; s.drag = { ox: p.x - s.h.x, oy: p.y - s.h.y, x: s.h.x, y: s.h.y, sx: e.clientX, sy: e.clientY, moved: 0 }; e.currentTarget.setPointerCapture(e.pointerId); },
    onPointerMove: (e: PointerEvent<HTMLElement>) => { const d = sim.current!.drag; if (!d) return; const p = point(e); d.x = p.x - d.ox; d.y = p.y - d.oy; d.moved = Math.max(d.moved, Math.hypot(e.clientX - d.sx, e.clientY - d.sy)); },
    onPointerUp: release,
    onPointerCancel: release,
  };
  return { flip, handlers };
}
