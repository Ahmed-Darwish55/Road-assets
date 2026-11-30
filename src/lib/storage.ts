/** localStorage that never throws (private mode, blocked storage). */
export const storage = {
  get(key: string): string | null { try { return localStorage.getItem(key); } catch { return null; } },
  set(key: string, value: string): void { try { localStorage.setItem(key, value); } catch { /* ignored */ } },
};

export const KEYS = { lang: "docs-lang", mode: "docs-mode", view: "docs-view" } as const;
