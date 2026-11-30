import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { Button, Icon, PageHeader } from "@/components/ui";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { bloom, drawIn, gsap, onReveal, rise, still } from "@/lib/motion";
import { Badge } from "./Badge";
import { OrgChart } from "./OrgChart";
import { TEAM } from "./registry";
import { RoadLanes } from "./RoadLanes";

export default function TeamPage() {
  const { lang, t } = usePreferences();
  const { id } = useParams();
  const root = useRef<HTMLDivElement>(null);
  const [road, setRoad] = useState(false);
  const index = TEAM.findIndex((m) => m.id === id);
  useDocumentTitle(index >= 0 && TEAM[index].name[lang], t("team"), t("brand"));

  useEffect(() => { rise(root.current!.querySelectorAll("h1 span>span"), 0.1); }, [lang]);
  useEffect(() => {
    const el = root.current!;
    if (!road) { drawIn(el.querySelectorAll<SVGPathElement>(".org .wire"), { duration: 0.8 }); bloom(el.querySelectorAll(".org .root,.org .pcard"), 0.1); return; }
    if (still) return;
    const rtl = lang === "ar", q = (st: Element, sel: string) => st.querySelector(sel);
    drawIn(el.querySelectorAll<SVGPathElement>(".spine path.lay,.spine path.edge"), { duration: 1.8 });
    gsap.fromTo(el.querySelectorAll(".spine .mid,.lanes .car"), { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 1.2 });
    const stops = Array.from(el.querySelectorAll(".stop"));
    gsap.set(stops.map((x) => q(x, ".who")), { opacity: 0 });
    gsap.set(stops.flatMap((x) => [q(x, ".pin"), q(x, ".dot")]), { opacity: 0 });
    // Each stop arrives as it scrolls into view: pin, connector, then the card from its own side.
    return onReveal(stops, (st) => {
      const a = st.classList.contains("a"), from = (a ? -1 : 1) * (rtl ? -1 : 1) * 90, k = stops.indexOf(st);
      gsap.timeline({ delay: 0.15 + Math.min(k, 2) * 0.16 })
        .fromTo(q(st, ".pin"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2.4)" })
        .fromTo(q(st, ".dot"), { opacity: 1, scaleX: 0, transformOrigin: (a ? !rtl : rtl) ? "100% 50%" : "0% 50%" }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, "-=0.2")
        .fromTo(q(st, ".who"), { opacity: 0, x: from, rotation: from > 0 ? 3 : -3 }, { opacity: 1, x: 0, rotation: 0, duration: 0.8, ease: "back.out(1.5)", clearProps: "transform,opacity" }, "-=0.15")
        .fromTo(q(st, ".ph"), { scale: 0.4 }, { scale: 1, duration: 0.7, ease: "elastic.out(1,0.5)", clearProps: "transform" }, "-=0.55")
        .fromTo(st.querySelectorAll(".tx>*,.end>*"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: "power2.out", clearProps: "transform,opacity" }, "-=0.5");
    });
  }, [road, lang]);

  return (
    <div className="teampage" ref={root}>
      <PageHeader title={<span><span>{t("teamH")}</span></span>} lead={road ? t("teamRoad") : t("teamP")}>
        <Button onClick={() => setRoad(!road)}>
          <Icon name={road ? "cards" : "road"} className="arw" stroked strokeWidth={2.2} style={{ transform: "none" }} />
          {road ? t("showCards") : t("showAll")}
        </Button>
      </PageHeader>
      {road ? <RoadLanes /> : <OrgChart />}
      {index >= 0 && <Badge member={TEAM[index]} index={index} />}
    </div>
  );
}
