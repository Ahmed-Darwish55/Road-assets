import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { drawIn, gsap, still } from "@/lib/motion";
import { GATES, MAIN, RAMP, advance, fleet, poseAt, tripClock, type Pose } from "./road";

/** The flat hero: a living stretch of road with two counting stations. Also the fallback when WebGL is unavailable. */
export default function HeroScene({ onClock }: { onClock: (text: string) => void }) {
  const main = useRef<SVGPathElement>(null), ramp = useRef<SVGPathElement>(null), carsEl = useRef<SVGGElement>(null), svg = useRef<SVGSVGElement>(null);
  const [gates, setGates] = useState<(Pose & { name: string })[]>([]);

  useLayoutEffect(() => {
    const roads = { main: main.current!, ramp: ramp.current! }, L = roads.main.getTotalLength();
    setGates(GATES.map((g) => ({ ...poseAt(roads.main, L * g.at, 0), name: g.name })));
    const cars = fleet(), els = Array.from(carsEl.current!.children);
    const place = () => cars.forEach((c, i) => {
      const path = roads[c.road], g = poseAt(path, path.getTotalLength() * c.f, c.lane);
      els[i].setAttribute("transform", `translate(${g.x} ${g.y}) rotate(${(g.a * 180) / Math.PI + (c.v < 0 ? 180 : 0)})`);
    });
    place(); onClock(tripClock(still ? GATES[1].at : 0));
    if (still) return;
    drawIn(svg.current!.querySelectorAll<SVGPathElement>(".lay"), { duration: 1.6 });
    gsap.fromTo(carsEl.current, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 1.5 });
    gsap.fromTo(svg.current!.querySelectorAll(".dashes"), { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 1.3 });
    let raf = 0, last = performance.now();
    const tick = (now: number) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; onClock(tripClock(advance(cars, dt))); place(); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onClock]);

  useEffect(() => {
    if (!still && gates.length) gsap.fromTo(svg.current!.querySelectorAll(".gate"), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", transformBox: "fill-box" }, { opacity: 1, scale: 1, duration: 0.6, delay: 1.2, stagger: 0.25, ease: "back.out(1.7)" });
  }, [gates.length]);

  return (
    <svg ref={svg} viewBox="0 0 900 460" preserveAspectRatio="xMidYMid slice">
      <path className="lay shoulder" d={RAMP} /><path className="lay asphalt" d={RAMP} /><path className="dashes" d={RAMP} />
      <path className="lay shadow" d={MAIN} />
      <path className="lay shoulder" d={MAIN} /><path ref={main} className="lay asphalt" d={MAIN} /><path className="dashes" d={MAIN} />
      <path ref={ramp} d={RAMP} fill="none" />
      {gates.map((g) => {
        const sx = Math.sin(g.a), cx = Math.cos(g.a), px = g.x + sx * 52, py = g.y - cx * 52;
        return (
          <g key={g.name} className="gate">
            <line x1={g.x + sx * 38} y1={g.y - cx * 38} x2={g.x - sx * 38} y2={g.y + cx * 38} />
            <circle className="ring" cx={px} cy={py} r="15" /><circle cx={px} cy={py} r="15" />
            <text x={px} y={py + 5} textAnchor="middle">{g.name}</text>
          </g>
        );
      })}
      <g ref={carsEl}>{fleet().map((c, i) => (<g key={i} className={c.probe ? "car probe" : "car"}><rect x="-9" y="-4.5" width="18" height="9" rx="3" /><rect className="glass" x="1" y="-3" width="4.5" height="6" rx="1" /></g>))}</g>
    </svg>
  );
}
