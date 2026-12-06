/**
 * v179 · On a phone held upright the deck asks to be turned instead of shrinking into the middle.
 * Shown only by CSS (portrait, ≤ 820px wide); its wording comes from deck.json → ui.rotate / ui.rotateHint.
 */
export const RotateHint = ({ ui }: { ui: Record<string, string> }) => (
  <div id="rot" role="dialog" aria-label={ui.rotate}>
    <div className="rotw">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <path className="rarc" d="M28 36A42 42 0 0 1 92 30" />
        <path className="rarh" d="M86 20l7 10-12 3" />
        <g className="rph">
          <rect x="42" y="30" width="36" height="62" rx="8" />
          <path d="M54 37h12" />
          <circle cx="60" cy="84" r="2.5" />
        </g>
      </svg>
      <b>{ui.rotate}</b>
      <span>{ui.rotateHint}</span>
    </div>
  </div>
);
