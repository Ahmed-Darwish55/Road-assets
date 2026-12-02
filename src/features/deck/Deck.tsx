import { memo, useRef } from "react";
import { AppWindow } from "./components/AppWindow";
import { AppsDock } from "./components/AppsDock";
import { DeckFrame } from "./components/DeckFrame";
import { DeckHeader } from "./components/DeckHeader";
import { PermitModal } from "./components/PermitModal";
import { RoadTimeline } from "./components/RoadTimeline";
import type { DeckDefinition } from "./engine/types";
import { useDeckEngine } from "./hooks/useDeckEngine";
import { useIsolatedStyles } from "./hooks/useIsolatedStyles";
import css from "./styles/deck.css?inline";

/**
 * A whole presentation from one definition (JSON + assets + scene library).
 *
 * React renders the player's shell once; the engine then owns everything that moves.
 * The component is memoised and takes a single stable prop, so React never re-renders over the engine's work.
 */
export const Deck = memo(function Deck({ definition }: { definition: DeckDefinition }) {
  const host = useRef<HTMLDivElement>(null);
  const { brand, ui } = definition.file;
  useIsolatedStyles(css);
  useDeckEngine(host, definition);
  return (
    <DeckFrame ref={host}>
      <div id="world">
        <DeckHeader brand={brand} ui={ui} />
        <RoadTimeline />
      </div>
      <AppsDock label={ui.apps} />
      <AppWindow ui={ui} />
      <PermitModal ui={ui} />
    </DeckFrame>
  );
});
