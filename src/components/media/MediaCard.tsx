import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "@/components/ui/Icon";

export interface MediaCardProps {
  /** Route the whole card links to. */
  to: string;
  /** Screenshot shown at 16:10. Without it a plain green stage is drawn. */
  image?: string;
  /** Small label over the image, e.g. a slide count. */
  badge?: ReactNode;
  title: string;
  /** The same title in the other language. */
  altTitle?: string;
  altLang?: string;
  summary?: string;
  /** Muted line at the bottom, e.g. the last update. */
  note?: string;
}

/** A card led by a large screenshot, with a play button on hover. Used for presentations; fits any visual item. */
export function MediaCard({ to, image, badge, title, altTitle, altLang, summary, note }: MediaCardProps) {
  return (
    <Link to={to} className="show">
      <span className="shot">
        {image ? <img src={image} alt="" loading="lazy" /> : <span className="noshot" />}
        <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg></span>
        {badge ? <span className="count">{badge}</span> : null}
      </span>
      <span className="meta">
        <b>{title}</b>
        {altTitle ? <span className="alt" lang={altLang}>{altTitle}</span> : null}
        {summary ? <span className="sum">{summary}</span> : null}
        <span className="row"><span className="when">{note}</span><span className="go"><Arrow /></span></span>
      </span>
    </Link>
  );
}
