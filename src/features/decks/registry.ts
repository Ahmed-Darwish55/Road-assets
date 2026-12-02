import { env } from "@/config/env";
import { deckLoader, deckSlideCount, deckThumbUrl, project } from "@/projects";
import type { Deck } from "@/types";

export const DECKS = project.decks;
export const findDeck = (slug?: string) => DECKS.find((d) => d.slug === slug);
/** A standalone HTML deck is served from the decks base; a scene-engine deck has no URL of its own. */
export const deckUrl = (deck: Deck) => (deck.src ? `${env.decksBase}/${deck.src}/index.html` : undefined);
export const deckThumb = (deck: Deck) => deckThumbUrl(deck) ?? (deck.src && deck.thumb ? `${env.decksBase}/${deck.src}/${deck.thumb}` : undefined);
export { deckLoader, deckSlideCount };
