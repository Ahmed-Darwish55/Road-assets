/** Full-size view of the truck-permit sample. The image itself comes from the deck's assets. */
export const PermitModal = ({ ui }: { ui: Record<string, string> }) => (
  <div className="modal" id="permit" role="dialog" aria-modal="true" aria-label={ui.permit}>
    <div className="cap">{ui.permitCaption}</div>
    <button className="x">{ui.permitClose}</button>
    <div className="sheet" />
  </div>
);
