import { memo, useEffect, useRef } from "react";
import { AppWindow } from "./components/AppWindow";
import { AppsDock } from "./components/AppsDock";
import { DeckFrame } from "./components/DeckFrame";
import { DeckHeader } from "./components/DeckHeader";
import { PermitModal } from "./components/PermitModal";
import { RotateHint } from "./components/RotateHint";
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
/** onExit: where the exit button and the Escape key take the viewer (the hub decides, the player does not know routes). */
export const Deck = memo(function Deck({ definition, onExit }: { definition: DeckDefinition; onExit?: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const { brand, ui } = definition.file;
  useIsolatedStyles(css);
  const engine = useDeckEngine(host, definition);
  useEffect(() => {
    if (!onExit) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.fullscreenElement || engine.current?.overlayOpen) return;
      onExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onExit, engine]);
  return (
    <>
    <DeckFrame ref={host}>
      <div id="world">
        <DeckHeader brand={brand} ui={ui} onExit={onExit} />
        <RoadTimeline />
      </div>
      <AppsDock label={ui.apps} />
      <AppWindow ui={ui} />
      <PermitModal ui={ui} />
    </DeckFrame>
    <RotateHint ui={ui} />
    </>
  );
});
