import { Link } from "react-router-dom";
import { Arrow } from "@/components/ui";
import type { Lang } from "@/types";

interface Props {
  to: string;
  /** The small plate above the sign: a category, a slide count… */
  tab: string;
  title: string;
  altTitle: string;
  altLang: Lang;
  summary: string;
  path: string;
  /** Read by screen readers only. */
  note?: string;
  compact?: boolean;
}

/** Anything with a destination, drawn as a bilingual highway guide sign. */
export function SignCard({ to, tab, title, altTitle, altLang, summary, path, note, compact }: Props) {
  return (
    <Link to={to} className={"sign" + (compact ? " compact" : "")}>
      <span className="tab">{tab}</span>
      <span className="plate">
        <b>{title}</b>
        <span className="alt" lang={altLang}>{altTitle}</span>
        <i className="rule" />
        <span className="sum">{summary}</span>
        <span className="row"><span className="mono">{path}</span><span className="go"><Arrow /></span></span>
      </span>
      <span className="posts" aria-hidden="true"><i /><i /></span>
      {note && <span className="sr">{note}</span>}
    </Link>
  );
}
