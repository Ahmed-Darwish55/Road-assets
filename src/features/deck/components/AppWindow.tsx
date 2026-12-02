/** The window a system opens in, inside the tablet. Frames are created on demand by engine/runtime/apps. */
export const AppWindow = ({ ui }: { ui: Record<string, string> }) => (
  <div id="app" role="dialog" aria-modal="true">
    <div className="scr">
      <header>
        <div><b id="appname" /><small id="appmode">{ui.appMode}</small></div>
        <div className="appbtns">
          <button id="appsw" style={{ display: "none" }} />
          <button id="appnew" style={{ display: "none" }}>{ui.openNew}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16 16 8M9.5 8H16v6.5" /></svg></button>
          <button id="close" aria-label={ui.close} title={ui.close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg></button>
        </div>
      </header>
      <div id="frames" />
    </div>
  </div>
);
