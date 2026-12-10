import { useEffect, useRef, type CSSProperties } from "react";
import { usePreferences } from "@/app/PreferencesProvider";
import { Icon } from "@/components/ui";
import { gsap, pop, still } from "@/lib/motion";
import type { Member } from "@/types";
import { CardBack, CardFront } from "./IdCard";
import { Person } from "./Person";
import { usePendulum } from "./usePendulum";

const NECK = {
  m: { left: { x: 172, y: 258 }, right: { x: 228, y: 258 } },
  f: { left: { x: 175, y: 262 }, right: { x: 225, y: 262 } },
};

/** The member wearing the card on a lanyard. */
export function Wearer({ member: m, index }: { member: Member; index: number }) {
  const { t } = usePreferences();
  const stage = useRef<HTMLDivElement>(null), hang = useRef<HTMLDivElement>(null), card = useRef<HTMLDivElement>(null);
  const sL = useRef<SVGPathElement>(null), pL = useRef<SVGPathElement>(null), sR = useRef<SVGPathElement>(null), pR = useRef<SVGPathElement>(null);
  const female = m.gender === "f";
  const { flip, handlers } = usePendulum({ stage, hang, card, straps: [sL, pL, sR, pR] }, NECK[m.gender], m.id);

  useEffect(() => {
    if (!still) gsap.fromTo(stage.current!.querySelector(".person"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "transform" });
  }, [m.id]);

  return (
    <div className="stage" ref={stage}>
      <Person female={female} veil={m.veil} collar={false} className="figure" />
      <svg className="straps" viewBox="0 0 400 940" aria-hidden="true">
        <defs><linearGradient id="st-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b6659" /><stop offset=".5" stopColor="#5a8f80" /><stop offset="1" stopColor="#3b6659" /></linearGradient></defs>
        <path ref={sL} className="ribbon" /><path ref={pL} className="print" /><path ref={sR} className="ribbon" /><path ref={pR} className="print" />
        {female && m.veil ? null : female
          ? <path fill="#fbf6ec" stroke="#d9d2c3" strokeWidth="1.2" strokeLinejoin="round" d="M181 238c4 14 10 24 19 32l-27 16c-6-12-8-26-6-40zM219 238c-4 14-10 24-19 32l27 16c6-12 8-26 6-40z" />
          : <path fill="#fff" stroke="#d5d9d8" strokeWidth="1.2" strokeLinejoin="round" d="M178 238l22 30-28 18-8-36zM222 238l-22 30 28 18 8-36z" />}
      </svg>
      <div className="hang" ref={hang}>
        <svg className="hook" viewBox="0 0 36 46" aria-hidden="true">
          <rect x="6" y="0" width="24" height="14" rx="3" fill="#3b6659" /><circle cx="18" cy="20" r="7" fill="none" stroke="#B99C16" strokeWidth="4" />
          <path d="M18 27v5M11 32h14v5a7 7 0 0 1-14 0z" fill="none" stroke="#B99C16" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="card3d" ref={card} style={{ "--tone": m.tone } as CSSProperties} role="button" tabIndex={0} aria-label={t("flip")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } }} {...handlers}>
          <div className="cside front"><i className="slot" /><CardFront member={m} index={index} /></div>
          <div className="cside back"><i className="slot" /><CardBack member={m} index={index} /></div>
        </div>
      </div>
      <div className="under">
        <button type="button" className="flipbtn" onClick={(e) => { flip(); pop(e.currentTarget); }}><Icon name="flip" />{t("flip")}</button>
        <p className="hint">{t("dragHint")}</p>
      </div>
    </div>
  );
}
