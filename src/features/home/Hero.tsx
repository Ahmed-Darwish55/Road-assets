import { Suspense, lazy, useCallback, useRef, useState } from "react";
import { usePreferences } from "@/app/PreferencesProvider";
import { env } from "@/config/env";
import { still } from "@/lib/motion";
import HeroScene from "./HeroScene";

// three.js is only downloaded when the 3D hero is actually shown.
const HeroScene3D = lazy(() => import("./HeroScene3D"));

const hasWebGL = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } })();

/** The road behind the headline, with the travel-time readout. */
export function Hero() {
  const { t, lang } = usePreferences();
  const clock = useRef<HTMLElement>(null);
  const [flat, setFlat] = useState(!env.hero3d || !hasWebGL);
  // The clock ticks every frame, so it writes to the element instead of re-rendering React.
  const onClock = useCallback((text: string) => { if (clock.current && clock.current.textContent !== text) clock.current.textContent = text; }, []);
  const onFail = useCallback(() => setFlat(true), []);
  return (
    <div className="scene" aria-hidden="true">
      {flat ? <HeroScene onClock={onClock} /> : <Suspense fallback={null}><HeroScene3D rtl={lang === "ar"} still={still} onClock={onClock} onFail={onFail} /></Suspense>}
      <div className="readout"><span>{t("travel")} <i className="mono">A → B</i></span><b className="mono" ref={clock}>0:00</b><small>{t("demo")}</small></div>
    </div>
  );
}
