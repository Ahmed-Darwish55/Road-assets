import { useEffect, useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { Icon } from "@/components/ui";
import { gsap, still } from "@/lib/motion";
import type { Member } from "@/types";
import { Cv } from "./Cv";
import { neighbour } from "./registry";
import { Wearer } from "./Wearer";

/** The member's full-screen view: wearing the card, with the CV sheet beside. */
export function Badge({ member: m, index }: { member: Member; index: number }) {
  const { lang, t } = usePreferences();
  const nav = useNavigate();
  const root = useRef<HTMLDivElement>(null);
  const step = (d: number) => nav("/team/" + neighbour(index, d).id, { replace: true });
  const close = () => nav("/team");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); else if (e.key === "ArrowRight") step(lang === "ar" ? -1 : 1); else if (e.key === "ArrowLeft") step(lang === "ar" ? 1 : -1); };
    addEventListener("keydown", onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m.id, lang]);

  // Scale the figure to the window height on wide screens.
  useLayoutEffect(() => {
    const fit = () => { const st = root.current!.querySelector<HTMLElement>(".stage")!; st.style.setProperty("zoom", innerWidth <= 900 ? "" : Math.max(0.5, Math.min(1, (innerHeight - 70) / 940)).toFixed(3)); };
    fit(); addEventListener("resize", fit); return () => removeEventListener("resize", fit);
  }, [m.id]);

  useEffect(() => {
    if (still) return;
    const el = root.current!;
    gsap.fromTo(el.querySelector(".cv"), { opacity: 0, x: lang === "ar" ? -46 : 46 }, { opacity: 1, x: 0, duration: 0.6, delay: 0.15, ease: "power3.out", clearProps: "transform" });
    gsap.fromTo(el.querySelectorAll(".cv section"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, delay: 0.4, stagger: 0.07, ease: "power2.out", clearProps: "transform,opacity" });
    gsap.fromTo(el.querySelectorAll(".bars u"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, delay: 0.7, stagger: 0.08, ease: "power3.out" });
  }, [m.id, lang]);

  return (
    <div className="badge" ref={root} role="dialog" aria-modal="true" aria-label={m.name[lang]} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <button type="button" className="x" onClick={close} aria-label={t("close")}><Icon name="close" /></button>
      <Wearer key={m.id} member={m} index={index} />
      <Cv member={m} index={index} onStep={step} />
    </div>
  );
}
