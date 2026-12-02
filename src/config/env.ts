/**
 * Every environment value the app reads, parsed once and typed. See .env.example.
 * VITE_DEFAULT_LANG and VITE_DEFAULT_THEME are read by the inline script in index.html, before React starts.
 */
const raw = import.meta.env;
const trimSlash = (s: string) => s.replace(/\/+$/, "");

export const env = {
  pagesBase: trimSlash(raw.VITE_PAGES_BASE ?? "/pages"),
  decksBase: trimSlash(raw.VITE_DECKS_BASE ?? "/decks"),
  /** Folder name under src/projects. Empty: the first project. */
  project: raw.VITE_PROJECT as string | undefined,
  hero3d: raw.VITE_HERO_3D !== "false",
} as const;
