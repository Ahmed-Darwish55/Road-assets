import { forwardRef, type ReactNode } from "react";

/**
 * The tablet: a frame that fills the window with the same margin on all four sides,
 * and inside it the stage: 900 units tall, as wide as the tablet (1600 at least), scaled by the engine to fit.
 * Header and road follow the stage's width; each slide keeps its designed width, centred.
 */
export const DeckFrame = forwardRef<HTMLDivElement, { children: ReactNode }>(({ children }, ref) => (
  <div id="fit" ref={ref} dir="rtl" lang="ar">
    <div id="dev">
      <i id="devroad" />
      <div id="stage">{children}</div>
    </div>
  </div>
));
DeckFrame.displayName = "DeckFrame";
