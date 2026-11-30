import { env } from "@/config/env";
import decks from "@/data/decks.json";
import type { Deck } from "@/types";

export const DECKS = decks as Deck[];
export const findDeck = (slug?: string) => DECKS.find((d) => d.slug === slug);
/** `src` in decks.json is the deck's folder under the decks base. */
export const deckUrl = (deck: Deck) => `${env.decksBase}/${deck.src}/index.html`;
