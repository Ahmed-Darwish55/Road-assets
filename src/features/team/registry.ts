import team from "@/data/team.json";
import type { Lang, Member, TimelineItem } from "@/types";

export const TEAM = team as Member[];

// Photos live in src/assets/images/team; Vite fingerprints and serves them.
const photos = import.meta.glob<string>("@/assets/images/team/*", { eager: true, query: "?url", import: "default" });
export const photoUrl = (m: Member) => (m.photo ? photos[`/src/assets/images/team/${m.photo}`] ?? "" : "");

export const memberCode = (index: number) => String(9750 + index * 7 + 3);
export const barcode = (id: string) => [...id].map((c, i) => 1 + ((c.charCodeAt(0) + i * 7) % 4));
export const periodOf = (x: TimelineItem, lang: Lang) => (lang === "en" && x.periodEn ? x.periodEn : x.period);
export const neighbour = (index: number, step: number) => TEAM[(index + step + TEAM.length) % TEAM.length];
