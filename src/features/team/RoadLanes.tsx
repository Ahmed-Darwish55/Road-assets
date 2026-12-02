import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { Arrow } from "@/components/ui";
import { Photo } from "./Person";
import { TEAM, memberCode } from "./registry";

/** The team standing along a road, alternating sides. */
export function RoadLanes() {
  const { lang, other } = usePreferences();
  return (
    <div className="lanes">
      <svg className="spine" viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true"><path className="lay" d="M30 0V100" /><path className="edge" d="M14 0V100" /><path className="edge" d="M46 0V100" /><path className="mid" d="M30 0V100" /></svg>
      <i className="car" aria-hidden="true" /><i className="car up" aria-hidden="true" />
      {TEAM.map((m, i) => (
        <Link key={m.id} to={"/team/" + m.id} className={"stop " + (i % 2 ? "b" : "a")} style={{ "--tone": m.tone } as CSSProperties}>
          <i className="dot" /><i className="pin" />
          <span className="who">
            <span className="ph"><Photo member={m} /></span>
            <span className="tx"><b>{m.name[lang]}</b><small lang={other}>{m.name[other]}</small><em>{m.role[lang]}</em></span>
            <span className="end"><span className="mono">{memberCode(i)}</span><span className="go"><Arrow /></span></span>
          </span>
        </Link>
      ))}
    </div>
  );
}
