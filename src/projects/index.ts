/**
 * Project registry.
 *
 * One folder per project, nothing but data inside it:
 *
 *   projects/<id>/project.json      name and project-specific wording
 *   projects/<id>/docs.json         documents shown on the Docs tab
 *   projects/<id>/categories.json   their categories
 *   projects/<id>/decks.json        presentations shown on the Presentations tab
 *   projects/<id>/team.json         team members   (photos in team/photos/)
 *   projects/<id>/decks/<slug>/     one presentation: deck.json + assets + index.ts
 *
 * Adding a project = adding a folder. The hub shows the one named by VITE_PROJECT, or the first one.
 */
import { env } from "@/config/env";
import type { DeckDefinition } from "@/features/deck";
import type { Deck, Member } from "@/types";
import type { Project, ProjectManifest } from "./types";

const eager = <T,>(files: Record<string, T>) => (id: string, name: string) => files[`./${id}/${name}`];
const manifests = import.meta.glob<ProjectManifest>("./*/project.json", { eager: true, import: "default" });
const docs = eager(import.meta.glob<Project["docs"]>("./*/docs.json", { eager: true, import: "default" }));
const categories = eager(import.meta.glob<Project["categories"]>("./*/categories.json", { eager: true, import: "default" }));
const decks = eager(import.meta.glob<Project["decks"]>("./*/decks.json", { eager: true, import: "default" }));
const team = eager(import.meta.glob<Project["team"]>("./*/team.json", { eager: true, import: "default" }));

export const PROJECTS: Record<string, Project> = Object.fromEntries(
  Object.values(manifests).map((m) => [m.id, {
    ...m,
    docs: docs(m.id, "docs.json") ?? [],
    categories: categories(m.id, "categories.json") ?? {},
    decks: decks(m.id, "decks.json") ?? [],
    team: team(m.id, "team.json") ?? [],
  }]),
);

/** The project this build serves. */
export const project: Project = PROJECTS[env.project ?? ""] ?? Object.values(PROJECTS)[0];

// Files that belong to a project are addressed by path, so Vite can fingerprint them.
const photos = import.meta.glob<string>("./*/team/photos/*", { eager: true, query: "?url", import: "default" });
const thumbs = import.meta.glob<string>("./*/decks/*/thumb.*", { eager: true, query: "?url", import: "default" });
// Only the slide list of each deck.json is read here, for the count on its card.
const slideLists = import.meta.glob<unknown[]>("./*/decks/*/deck.json", { eager: true, import: "slides" });
// Presentations are heavy; each one is its own chunk, fetched when opened.
const deckModules = import.meta.glob<DeckDefinition>("./*/decks/*/index.ts", { import: "default" });

export const memberPhoto = (m: Member) => (m.photo ? photos[`./${project.id}/team/photos/${m.photo}`] ?? "" : "");
export const deckThumbUrl = (deck: Deck) => (deck.thumb ? thumbs[`./${project.id}/decks/${deck.slug}/${deck.thumb}`] : undefined);
export const deckSlideCount = (deck: Deck) => deck.slides ?? slideLists[`./${project.id}/decks/${deck.slug}/deck.json`]?.length ?? 0;
/** Loader for a scene-engine presentation, or undefined when the project has no such folder. */
export const deckLoader = (slug: string) => deckModules[`./${project.id}/decks/${slug}/index.ts`];
