import { useEffect } from "react";

/** Sets the tab title from its parts, e.g. ["Docs", "Docs Hub"] → "Docs · Docs Hub". */
export function useDocumentTitle(...parts: (string | false | null | undefined)[]) {
  const title = parts.filter(Boolean).join(" · ");
  useEffect(() => { if (title) document.title = title; }, [title]);
}
