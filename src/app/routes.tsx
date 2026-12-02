import { lazy } from "react";
import { Navigate, type RouteObject } from "react-router-dom";
import { HubLayout } from "@/components/layout/HubLayout";
import HomePage from "@/features/home/HomePage";

// Every page but the home page is its own chunk, fetched when first opened.
const DocsPage = lazy(() => import("@/features/docs/DocsPage"));
const DocViewer = lazy(() => import("@/features/docs/DocViewer"));
const DecksPage = lazy(() => import("@/features/decks/DecksPage"));
const DeckViewer = lazy(() => import("@/features/decks/DeckViewer"));
const TeamPage = lazy(() => import("@/features/team/TeamPage"));

export const routes: RouteObject[] = [
  // A presentation owns the whole window; DeckViewer adds the hub frame itself when it has to.
  { path: "/presentations/:slug", element: <DeckViewer /> },
  {
    element: <HubLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/docs", element: <DocsPage /> },
      { path: "/presentations", element: <DecksPage /> },
      { path: "/team", element: <TeamPage /> },
      { path: "/team/:id", element: <TeamPage /> },
      // Short links kept from earlier versions.
      { path: "/assets", element: <Navigate to="/road-assets-tree" replace /> },
      { path: "/tomtom", element: <Navigate to="/tomtom-travel-time" replace /> },
      { path: "/:slug", element: <DocViewer /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
];
