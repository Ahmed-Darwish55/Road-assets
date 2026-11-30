import type { CSSProperties, PointerEvent } from "react";
import { Link } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { still } from "@/lib/motion";
import { CardFront } from "./IdCard";
import { TEAM } from "./registry";

// A card leans towards the pointer.
const lean = (e: PointerEvent<HTMLElement>) => {
  if (still) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(1) + "deg");
  el.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 12).toFixed(1) + "deg");
};
const level = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };

/** The whole team as a structure of ID cards wired to one root. */
export function OrgChart() {
  const { lang, t } = usePreferences();
  const n = TEAM.length, x = (k: number) => ((k + 0.5) / n) * 1000;
  return (
    <div className="org">
      <div className="root"><b>{t("orgRoot")}</b><span className="mono">{n}</span></div>
      <svg className="wires" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">
        <path className="wire" d="M500 0V34" />{TEAM.map((_, k) => <path key={k} className="wire" d={`M500 34H${x(k)}V70`} />)}
        <path className="mid" d={`M${x(0)} 34H${x(n - 1)}`} />
      </svg>
      <div className="people" style={{ "--n": n } as CSSProperties}>
        {TEAM.map((m, i) => (
          <Link key={m.id} to={"/team/" + m.id} className="pcard" style={{ "--tone": m.tone } as CSSProperties} onPointerMove={lean} onPointerLeave={level} aria-label={m.name[lang]}>
            <i className="slot" /><CardFront member={m} index={i} />
          </Link>
        ))}
      </div>
    </div>
  );
}
