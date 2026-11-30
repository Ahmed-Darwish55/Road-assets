import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { DOCS } from "@/features/docs/registry";
import { dirOf, messages, otherLang, translate, type MessageKey, type Messages } from "@/lib/i18n";
import { pageTurn, themeReveal } from "@/lib/motion";
import { KEYS, storage } from "@/lib/storage";
import type { DocsView, Lang, Mode } from "@/types";

interface Preferences {
  lang: Lang;
  other: Lang;
  mode: Mode;
  view: DocsView;
  /** Raw messages of the current language, for the few non-string entries. */
  m: Messages;
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
  setLang: (next: Lang) => void;
  setMode: (next: Mode, origin: Element) => void;
  setView: (next: DocsView) => void;
}

const Ctx = createContext<Preferences | null>(null);
const page = document.documentElement;

/** Language, theme and docs view: read once from the page (set by the inline script in index.html), kept in storage. */
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(page.lang === "en" ? "en" : "ar");
  const [mode, setModeState] = useState<Mode>(page.getAttribute("data-mode") === "dark" ? "dark" : "light");
  const [view, setViewState] = useState<DocsView>(storage.get(KEYS.view) === "sidebar" ? "sidebar" : "cards");

  // Standalone pages read their own storage keys; keep them in step with the hub.
  useEffect(() => {
    DOCS.forEach((d) => {
      if (d.sync?.modeKey) storage.set(d.sync.modeKey, mode);
      if (d.sync?.langKey) storage.set(d.sync.langKey, lang);
    });
  }, [lang, mode]);

  const setLang = useCallback((next: Lang) => {
    if (next === lang) return;
    pageTurn(document.getElementById("wrap"), next === "ar", () => {
      page.lang = next; page.dir = dirOf(next); storage.set(KEYS.lang, next);
      flushSync(() => setLangState(next));
    });
  }, [lang]);

  const setMode = useCallback((next: Mode, origin: Element) => {
    if (next === mode) return;
    themeReveal(origin, next, () => {
      page.setAttribute("data-mode", next); storage.set(KEYS.mode, next);
      flushSync(() => setModeState(next));
    });
  }, [mode]);

  const setView = useCallback((next: DocsView) => { storage.set(KEYS.view, next); setViewState(next); }, []);

  const value = useMemo<Preferences>(() => ({
    lang, other: otherLang(lang), mode, view, m: messages(lang),
    t: (key, vars) => translate(lang, key, vars), setLang, setMode, setView,
  }), [lang, mode, view, setLang, setMode, setView]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePreferences(): Preferences {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePreferences must be used inside <PreferencesProvider>");
  return v;
}
