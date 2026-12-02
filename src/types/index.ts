export type Lang = "ar" | "en";
export type Mode = "light" | "dark";
export type DocsView = "cards" | "sidebar";
export type Localized = Record<Lang, string>;

export interface Category extends Localized { color: string }

export interface Doc {
  slug: string;
  category: string;
  icon: string;
  title: Localized;
  summary: Localized;
  updated: string;
  /** Folder of a standalone page under the pages base. Omit for a React page registered in features/docs/pages.ts. */
  src?: string;
  /** Storage keys the standalone page reads, so it opens in the hub's language and theme. */
  sync?: { modeKey?: string; langKey?: string; langHash?: boolean };
}

export interface Deck { slug: string; title: Localized; summary: Localized; updated: string; slides: number; src: string; thumb?: string }

export interface TimelineItem { title: Localized; place: Localized; period: string; periodEn?: string; note?: Localized }

export interface Member {
  id: string;
  name: Localized;
  mark: string;
  tone: string;
  gender: "m" | "f";
  /** File name under src/assets/images/team. Empty shows the drawn portrait. */
  photo: string;
  demo?: boolean;
  role: Localized;
  summary: Localized;
  experience: TimelineItem[];
  education: TimelineItem[];
  skills: { name: string; level: number }[];
  languages: { name: Localized; level: Localized }[];
  contact: { label: Localized; value: string | Localized }[];
}
