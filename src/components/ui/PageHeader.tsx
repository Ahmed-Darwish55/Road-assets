import type { ReactNode } from "react";

interface Props { title: ReactNode; lead?: ReactNode; children?: ReactNode }

/** Page title with a lead line and an optional control at the far side. */
export const PageHeader = ({ title, lead, children }: Props) => (
  <div className="head top"><div><h1>{title}</h1>{lead && <p>{lead}</p>}</div>{children}</div>
);
