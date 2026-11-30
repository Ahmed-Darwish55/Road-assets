import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "./Icon";

interface Props { title: string; lead: string; more?: { to: string; label: string }; children: ReactNode }

/** A titled band of the home page; it opens when scrolled into view (class "reveal"). */
export const SectionBand = ({ title, lead, more, children }: Props) => (
  <section className="band reveal">
    <div className="head"><div><h2>{title}</h2><p>{lead}</p></div>{more && <Link className="more" to={more.to}>{more.label}<Arrow /></Link>}</div>
    {children}
  </section>
);
