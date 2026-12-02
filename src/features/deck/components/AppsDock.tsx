/** The notch at the top of the tablet. The engine fills it with the apps listed under content.apps. */
export const AppsDock = ({ label }: { label: string }) => (
  <nav id="dock" aria-label={label}>
    <i className="islbg" />
    <button className="islpill" aria-label={label} aria-expanded="false" />
    <div className="islapps" />
  </nav>
);
