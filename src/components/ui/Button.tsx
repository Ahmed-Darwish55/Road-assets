import type { MouseEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { pop } from "@/lib/motion";

interface Props {
  variant?: "gold" | "ghost" | "solid";
  /** Renders a router link when set, a button otherwise. */
  to?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  children: ReactNode;
}

/** The site's one button. It springs back when pressed. */
export function Button({ variant = "solid", to, onClick, children }: Props) {
  const press = (e: MouseEvent<HTMLElement>) => { pop(e.currentTarget); onClick?.(e); };
  return to
    ? <Link className={"btn " + variant} to={to} onClick={press}>{children}</Link>
    : <button type="button" className={"btn " + variant} onClick={press}>{children}</button>;
}
