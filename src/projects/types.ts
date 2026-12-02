import type { Category, Deck, Doc, Localized, Member } from "@/types";
import type { Messages } from "@/lib/i18n";

/** project.json — the identity of one project and the wording that is its own. */
export interface ProjectManifest {
  id: string;
  name: Localized;
  /** Messages that replace the hub's defaults for this project (brand, hero lines…). */
  strings?: Partial<Record<"ar" | "en", Partial<Messages>>>;
}

/** Everything the hub shows for one project, read from the JSON files in its folder. */
export interface Project extends ProjectManifest {
  docs: Doc[];
  categories: Record<string, Category>;
  decks: Deck[];
  team: Member[];
}
