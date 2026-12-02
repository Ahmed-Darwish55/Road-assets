import { env } from "@/config/env";
import decks from "@/data/decks.json";
import type { Deck } from "@/types";

export const DECKS = decks as Deck[];
export const findDeck = (slug?: string) => DECKS.find((d) => d.slug === slug);
/** `src` in decks.json is the deck's folder under the decks base. */
export const deckUrl = (deck: Deck) => `${env.decksBase}/${deck.src}/index.html`;
/** `thumb` is a file name inside the deck's folder; decks without one get a plain stage on their card. */
export const deckThumb = (deck: Deck) => (deck.thumb ? `${env.decksBase}/${deck.src}/${deck.thumb}` : undefined);
