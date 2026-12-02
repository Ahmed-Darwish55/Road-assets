import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "@/components/ui";

interface Props {
  backTo: string;
  backLabel: string;
  title: string;
  path: string;
  /** Extra class on the root: the docs view ("cards" | "sidebar"). */
  variant?: string;
  tools?: ReactNode;
  external?: { href: string; label: string } | null;
  aside?: ReactNode;
  children: ReactNode;
}

/** A full-height viewer: a slim bar on top, the content filling the rest. */
export function ViewerLayout({ backTo, backLabel, title, path, variant = "cards", tools, external, aside, children }: Props) {
  return (
    <div className={"viewer " + variant}>
      <div className="vbar">
        <Link to={backTo} className="back"><Arrow />{backLabel}</Link>
        <b>{title}</b><span className="mono path">{path}</span>
        {tools}
        {external && <a className="ext" href={external.href} target="_blank" rel="noopener">{external.label}</a>}
      </div>
      <div className="vbody">{aside}<div className="frame">{children}</div></div>
    </div>
  );
}

/** A standalone page shown inside the viewer. */
export const EmbeddedPage = ({ src, title }: { src: string; title: string }) => (
  <iframe key={src} src={src} title={title} allow="fullscreen; clipboard-write" allowFullScreen />
);
