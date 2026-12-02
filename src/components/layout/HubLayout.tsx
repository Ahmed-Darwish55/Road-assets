import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { Nav } from "./Nav";

/**
 * The hub's frame: navigation on top, the page under it.
 * Used as a layout route (pages arrive through <Outlet/>) or directly around children.
 */
export function HubLayout({ children }: { children?: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="wrap" className="wrap">{children ?? <Outlet />}</main>
    </>
  );
}
