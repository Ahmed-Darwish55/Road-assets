/**
 * The MADAR Plus mark and its drawn wordmark. Colours come from the deck stylesheet (.mdr-*, .mw*),
 * so the same components serve the header and any scene that wants the logo.
 */
export const MadarMark = () => (
  <svg className="mdr" viewBox="0 0 240 240" aria-hidden="true"><g className="mdr-o"><circle cx="120" cy="120" r="100" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="4"/><g className="mdr-d"><circle cx="220" cy="120" r="7"/><circle cx="190.7" cy="190.7" r="7"/><circle cx="120" cy="220" r="7"/><circle cx="49.3" cy="190.7" r="7"/><circle cx="20" cy="120" r="7"/><circle cx="49.3" cy="49.3" r="7"/><circle cx="120" cy="20" r="7"/><circle cx="190.7" cy="49.3" r="7"/></g></g><path className="mdr-a" pathLength="1" d="M29.4 77.7A100 100 0 0 1 214 154.2" fill="none" strokeWidth="9" strokeLinecap="round"/><path className="mdr-r" d="M60 196C78 150 130 130 138 70L150 70C150 128 122 154 166 196Z"/><path className="mdr-l" d="M112 196C106 156 134 134 144 74" fill="none" strokeWidth="3.6" strokeDasharray="11 9"/><path className="mdr-p" d="M144 66C136 57 132 51 132 45A12 12 0 0 1 156 45C156 51 152 57 144 66Z"/><circle className="mdr-pd" cx="144" cy="45" r="4.6"/></svg>
);

export const MadarWordmark = ({ label }: { label: string }) => (
  <span className="mwm" role="img" aria-label={label}><span className="mw1">مد</span><svg className="mwa" viewBox="0 0 70 232" aria-hidden="true"><circle className="mwa-d" cx="35" cy="17" r="15"/><g className="mwa-r"><path d="M27 48h16l19 184H8z"/><path className="mwa-l" d="M35 60V224"/></g></svg><span className="mw2">ر</span><em className="mwp">بلس</em></span>
);
