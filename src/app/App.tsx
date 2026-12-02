import { Suspense, useEffect } from "react";
import { useLocation, useRoutes } from "react-router-dom";
import { ErrorBoundary } from "./ErrorBoundary";
import { routes } from "./routes";

export default function App() {
  const { pathname } = useLocation();
  const page = useRoutes(routes);
  // A new page starts at the top; a member's sheet opens over the team page, so it keeps its place.
  useEffect(() => { if (!pathname.startsWith("/team/")) scrollTo(0, 0); }, [pathname]);
  return (
    // Which frame a page gets (the hub's, or none for a full-window presentation) is decided in routes.tsx.
    <ErrorBoundary><Suspense fallback={null}>{page}</Suspense></ErrorBoundary>
  );
}
