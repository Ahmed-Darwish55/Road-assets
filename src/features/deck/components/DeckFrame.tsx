import { forwardRef, type ReactNode } from "react";

/**
 * The tablet: a frame that fills the window with the same margin on all four sides,
 * and inside it the fixed 1600×900 stage that the engine scales to fit.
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
