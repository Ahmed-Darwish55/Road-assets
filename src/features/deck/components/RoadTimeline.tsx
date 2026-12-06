/**
 * The road along the bottom of every slide. The engine plants one post per chapter in #posts
 * and drives #car to the current one.
 *
 * The viewBox is replaced by the engine on every fit (it is as wide as the stage, which grows with the
 * tablet), so the asphalt, kerb and dashes are drawn far past 1600 and are simply cut off.
 */
export const RoadTimeline = () => (
  <div id="road"><svg viewBox="0 0 1600 118" preserveAspectRatio="none">
    <rect x="0" y="44" width="4000" height="74" fill="#1b2522"/>
    <path d="M0 46H4000" stroke="#B99C16" strokeWidth="3"/>
    <path id="dash" d="M0 96H4000" stroke="#f3f1e8" strokeOpacity=".55" strokeWidth="4" strokeDasharray="46 40"/>
    <g id="posts"></g>
    <g id="car"><path d="M0 -13 L-26 0 L0 13 L-7 0 Z" fill="#e3c64a"/><circle r="22" fill="none" stroke="#e3c64a" strokeOpacity=".35" strokeWidth="2"/></g>
  </svg></div>
);
