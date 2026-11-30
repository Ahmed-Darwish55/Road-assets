import { useEffect, useRef, type ReactNode } from "react";
import { bloom } from "@/lib/motion";

/** A grid of signs that open one after another whenever `replayKey` changes. */
export function SignGrid({ children, replayKey }: { children: ReactNode; replayKey?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (ref.current) bloom(ref.current.children, 0.09); }, [replayKey]);
  return <div className="signs" ref={ref}>{children}</div>;
}
