import { useLayoutEffect } from "react";

const FONT = "https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap";

/**
 * The deck is a full-window stage with its own complete stylesheet. While it is on screen its CSS is the only CSS:
 * the host app's sheets are switched off and switched back on when the deck leaves, so neither side has to
 * defend against the other's global rules.
 */
export function useIsolatedStyles(css: string) {
  useLayoutEffect(() => {
    // Fonts included: the deck asks for its own weights, and extra weights from the host would change its type.
    const others = [...document.styleSheets].filter((sheet) => !sheet.disabled);
    others.forEach((sheet) => { sheet.disabled = true; });
    const style = document.createElement("style");
    style.dataset.deck = "";
    style.textContent = css;
    const font = Object.assign(document.createElement("link"), { rel: "stylesheet", href: FONT });
    document.head.append(font, style);
    return () => {
      style.remove();
      font.remove();
      others.forEach((sheet) => { sheet.disabled = false; });
    };
  }, [css]);
}
