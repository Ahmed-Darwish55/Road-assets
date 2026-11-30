import type { ReactNode } from "react";

interface Props { title: string; text?: string; art?: ReactNode }

export const EmptyState = ({ title, text, art }: Props) => (
  <div className="noshow">{art}<b>{title}</b>{text && <p>{text}</p>}</div>
);
