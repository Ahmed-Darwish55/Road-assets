/** The hero's stretch of road, shared by the flat drawing and the 3D scene. Coordinates are in a 900 × 460 frame. */
export const FRAME = { w: 900, h: 460 } as const;
export const MAIN = "M-60 430 C 180 430 300 330 450 280 S 730 150 960 120";
export const RAMP = "M960 400 C 800 400 700 360 600 290 S 420 150 330 40 L 300 -40";

/** Where the two counting stations stand, as fractions of the main road. */
export const GATES = [{ name: "A", at: 0.24 }, { name: "B", at: 0.52 }] as const;
/** Seconds the demo trip between the stations takes. */
export const TRIP_SECONDS = 312;

export interface Car { road: "main" | "ramp"; f: number; v: number; lane: number; probe?: boolean }
export const fleet = (): Car[] => [
  { road: "main", f: 0.02, v: 0.085, lane: 10, probe: true }, { road: "main", f: 0.45, v: 0.07, lane: 10 }, { road: "main", f: 0.8, v: 0.095, lane: 10 },
  { road: "main", f: 0.2, v: -0.075, lane: -10 }, { road: "main", f: 0.62, v: -0.09, lane: -10 },
  { road: "ramp", f: 0.1, v: 0.08, lane: 9 }, { road: "ramp", f: 0.6, v: 0.065, lane: 9 }, { road: "ramp", f: 0.4, v: -0.085, lane: -9 },
];

export interface Pose { x: number; y: number; a: number }
/** A point `offset` units to the side of the path at length `len`, with the heading there. */
export function poseAt(path: SVGPathElement, len: number, offset: number): Pose {
  const p = path.getPointAtLength(len), q = path.getPointAtLength(Math.min(len + 1, path.getTotalLength()));
  const a = Math.atan2(q.y - p.y, q.x - p.x);
  return { x: p.x - Math.sin(a) * offset, y: p.y + Math.cos(a) * offset, a };
}

/** The probe car's progress between the stations, as m:ss. */
export function tripClock(f: number): string {
  const [a, b] = GATES, k = Math.max(0, Math.min(1, (f - a.at) / (b.at - a.at))), s = Math.round(k * TRIP_SECONDS);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

/** Moves every car forward by dt seconds; returns the probe's position. */
export function advance(cars: Car[], dt: number): number {
  let probe = 0;
  for (const c of cars) { c.f = (c.f + c.v * dt + 1) % 1; if (c.probe) probe = c.f; }
  return probe;
}
