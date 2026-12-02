import { Link, NavLink } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { Icon, PillToggle } from "@/components/ui";
import type { Lang, Mode } from "@/types";

export function Nav() {
  const { t, lang, mode, setLang, setMode } = usePreferences();
  return (
    <nav className="nav">
      <Link to="/" className="brand" aria-label={t("brand")}>
        <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="var(--primary)" /><path d="M11 27 14 5h4l3 22" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><path d="M16 8v3M16 14v4M16 21v4" stroke="var(--gold-hi)" strokeWidth="2.2" strokeLinecap="round" /></svg>
        <b>{t("brand")}</b>
      </Link>
      <div className="links">
        <NavLink to="/docs">{t("docs")}</NavLink>
        <NavLink to="/presentations"><span className="full">{t("decks")}</span><span className="short">{t("decksShort")}</span></NavLink>
        <NavLink to="/team">{t("team")}</NavLink>
      </div>
      <div className="tools">
        <PillToggle<Lang> kind="lang" label={t("aLang")} value={lang} flippedClass="is-ar" onChange={setLang}
          options={[{ value: "en", content: "EN" }, { value: "ar", content: "ع" }]} />
        <PillToggle<Mode> kind="theme" label={t("aLook")} value={mode} flippedClass="is-dark" onChange={setMode}
          options={[{ value: "light", label: t("aLight"), content: <Icon name="sun" stroked /> }, { value: "dark", label: t("aDark"), content: <Icon name="moon" stroked /> }]} />
      </div>
    </nav>
  );
}
