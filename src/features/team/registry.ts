import { memberPhoto, project } from "@/projects";
import type { Lang, Member, TimelineItem } from "@/types";

export const TEAM: Member[] = project.team;

/** Photos live in the project folder (team/photos); Vite fingerprints and serves them. */
export const photoUrl = memberPhoto;

export const memberCode = (index: number) => String(9750 + index * 7 + 3);
export const barcode = (id: string) => [...id].map((c, i) => 1 + ((c.charCodeAt(0) + i * 7) % 4));
export const periodOf = (x: TimelineItem, lang: Lang) => (lang === "en" && x.periodEn ? x.periodEn : x.period);
export const neighbour = (index: number, step: number) => TEAM[(index + step + TEAM.length) % TEAM.length];
