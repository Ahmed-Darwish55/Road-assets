import { useEffect, useRef, type RefObject } from "react";
import { createDeck } from "../engine/createDeck";
import type { DeckDefinition, DeckInstance } from "../engine/types";

/**
 * Starts the engine once the shell is in the DOM and stops it when the component leaves.
 * Returns a ref to the running deck for hosts that want to drive it (next / prev / go).
 */
export function useDeckEngine(host: RefObject<HTMLElement>, definition: DeckDefinition) {
  const instance = useRef<DeckInstance | null>(null);
  useEffect(() => {
    if (!host.current) return;
    const deck = createDeck(host.current, definition);
    instance.current = deck;
    return () => { deck.destroy(); instance.current = null; };
  }, [host, definition]);
  return instance;
}
