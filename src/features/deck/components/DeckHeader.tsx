import type { DeckBrand } from "../engine/types";
import { MadarMark, MadarWordmark } from "./MadarMark";

interface Props { brand: DeckBrand; ui: Record<string, string>; onExit?: () => void }

/**
 * Top bar of the player: the authority's logo and platform name on one side, the controls on the other.
 * The buttons carry ids only; the engine wires them (engine/runtime/navigation, theme, counter).
 */
export function DeckHeader({ brand, ui, onExit }: Props) {
  return (
    <div className="top">
      <div className="mark">
        <div className="rga"><i className="rgalogo" role="img" aria-label={brand.authority} /><span>{brand.platform}</span></div>
        {brand.href ? (
          <a className="madar" href={brand.href} target="_blank" rel="noopener" aria-label={brand.product} title={brand.product}><MadarMark /><MadarWordmark label={brand.product} /></a>
        ) : (
          <div className="madar" aria-label={brand.product}><MadarMark /><MadarWordmark label={brand.product} /></div>
        )}
      </div>
      <div className="tools">{onExit && (
      <button className="ico" id="exit" aria-label={ui.exit} title={ui.exit} onClick={onExit}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-6h4v6"/></svg></button>
      )}<div className="nav">
      <button id="next" aria-label={ui.next}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button id="prev" aria-label={ui.prev}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M9 5l7 7-7 7"/></svg></button></div>
      <button className="ico" id="th" aria-label={ui.theme} title={ui.themeHint}><svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.2 5.2l1.8 1.8M17 17l1.8 1.8M18.8 5.2L17 7M7 17l-1.8 1.8"/></svg><svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg></button>
      <button className="ico" id="fs" aria-label={ui.fullscreen} title={ui.fullscreen}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
      <button className="ico" id="rp" aria-label={ui.replay} title={ui.replayHint}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12a8 8 0 108-8H7"/><path d="M10.5 1L7 4l3.500 3"/></svg></button><div className="count" id="cnt" role="button" tabIndex={0} aria-expanded="false" aria-label={ui.counter}><svg className="cring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16"/><circle id="cringv" cx="18" cy="18" r="16" pathLength="1"/></svg><b id="cur">01</b> / <span id="tot"></span></div>
      <div className="chap" id="chap"></div></div>
    </div>
  );
}
