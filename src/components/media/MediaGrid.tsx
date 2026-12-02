import { useEffect, useRef, type ReactNode } from "react";
import { bloom } from "@/lib/motion";

/** Grid for MediaCard items; its children bloom in, and again whenever `replayKey` changes. */
export function MediaGrid({ children, replayKey }: { children: ReactNode; replayKey?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current) bloom(ref.current.children, 0.09); }, [replayKey]);
  return <div className="shows" ref={ref}>{children}</div>;
}
