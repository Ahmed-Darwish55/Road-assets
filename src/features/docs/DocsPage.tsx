import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { SignGrid } from "@/components/road/SignGrid";
import { Arrow, Chips, PageHeader, SearchInput } from "@/components/ui";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { bloom } from "@/lib/motion";
import { DocSign } from "./DocSign";
import { DocsSidebar } from "./DocsSidebar";
import { CATEGORIES, DOCS, categoryOf, matches } from "./registry";
import { ViewToggle } from "./ViewToggle";

export default function DocsPage() {
  const { lang, t, view } = usePreferences();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const index = useRef<HTMLDivElement>(null);
  const cats = useMemo(() => [...new Set(DOCS.map((d) => d.category))], []);
  const list = DOCS.filter((d) => (cat === "all" || d.category === cat) && matches(d, query, true));
  useDocumentTitle(t("docs"), t("brand"));
  useEffect(() => { if (index.current) bloom(index.current.children, 0.09); }, [lang, view]);

  return (
    <div className="docs">
      <PageHeader title={t("exits")} lead={t("exitsLead")}><ViewToggle /></PageHeader>
      {view === "cards" ? (
        <>
          <div className="filters">
            <Chips value={cat} onChange={setCat} options={[
              { value: "all", label: t("all"), count: DOCS.length },
              ...cats.map((c) => ({ value: c, label: CATEGORIES[c][lang], count: DOCS.filter((d) => d.category === c).length })),
            ]} />
            <SearchInput value={query} onChange={setQuery} placeholder={t("search")} />
          </div>
          <SignGrid replayKey={lang + cat}>{list.map((d) => <DocSign key={d.slug} doc={d} />)}</SignGrid>
          {!list.length && <p className="none">{t("none")}</p>}
        </>
      ) : (
        <div className="split">
          <DocsSidebar query={query} onQuery={setQuery} />
          <div className="pane index" ref={index}>
            {DOCS.map((d) => (
              <Link key={d.slug} to={"/" + d.slug} className="line" style={{ "--k": categoryOf(d).color } as CSSProperties}>
                <i className="tag">{categoryOf(d)[lang]}</i>
                <span><b>{d.title[lang]}</b><small>{d.summary[lang]}</small></span>
                <span className="mono when">{d.updated}</span><Arrow />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
