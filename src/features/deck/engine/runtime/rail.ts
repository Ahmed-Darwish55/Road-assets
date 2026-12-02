// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import type { DeckContext } from "../types";

/**
 * Position rail: which station, and which slide inside it.
 */
export default function rail(deck: DeckContext) {
  const { N, enter, go, mark } = deck;
  window.__go = go;
  window.__n = N;
  mark(0);
  enter(0);
}
