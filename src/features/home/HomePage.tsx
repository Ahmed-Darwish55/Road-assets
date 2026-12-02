import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { Arrow, Button, SectionBand } from "@/components/ui";
import { DocSign } from "@/features/docs/DocSign";
import { DOCS } from "@/features/docs/registry";
import { Photo } from "@/features/team/Person";
import { TEAM } from "@/features/team/registry";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { bloom, gsap, onReveal, rise, still } from "@/lib/motion";
import { Hero } from "./Hero";

export default function HomePage() {
  const { lang, t, m } = usePreferences();
  const root = useRef<HTMLDivElement>(null);
  useDocumentTitle(t("brand"));
  useEffect(() => {
    const el = root.current!;
    rise(el.querySelectorAll(".hero h1 span>span"), 0.15);
    if (!still) gsap.fromTo(el.querySelectorAll(".hero .eyebrow,.hero .lead,.hero .cta"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.55, stagger: 0.1, ease: "power2.out", clearProps: "transform,opacity" });
    return onReveal(el.querySelectorAll(".reveal"), (sec) => bloom(sec.querySelectorAll(".sign,.member"), 0.1));
  }, [lang]);

  return (
    <div ref={root}>
      <header className="hero">
        <Hero />
        <div className="copy">
          <div className="eyebrow">{t("eyebrow")}</div>
          <h1>{m.h1.map((line, i) => (<span key={i} className={i ? "gold" : ""}><span>{line}</span></span>))}</h1>
          <p className="lead">{t("lead")}</p>
          <div className="cta">
            <Button variant="gold" to="/docs">{t("browse")}<Arrow /></Button>
            <Button variant="ghost" to="/team">{t("meet")}</Button>
          </div>
        </div>
      </header>

      <SectionBand title={t("exits")} lead={t("exitsLead")} more={{ to: "/docs", label: t("allDocs") }}>
        <div className="signs">{DOCS.map((d) => <DocSign key={d.slug} doc={d} />)}</div>
      </SectionBand>

      <SectionBand title={t("team")} lead={t("teamLead")} more={{ to: "/team", label: t("allTeam") }}>
        <div className="crew">
          {TEAM.map((p) => (
            <Link key={p.id} to={"/team/" + p.id} className="member">
              <span className="mface" style={{ "--tone": p.tone } as CSSProperties}><Photo member={p} /></span><b>{p.name[lang]}</b>{p.role[lang] && <small>{p.role[lang]}</small>}
            </Link>
          ))}
        </div>
      </SectionBand>
      <footer className="foot"><span>{t("foot")}</span><span>{t("counts", { d: DOCS.length, p: TEAM.length })}</span></footer>
    </div>
  );
}
