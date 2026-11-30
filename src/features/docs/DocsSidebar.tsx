import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { SearchInput } from "@/components/ui";
import { CATEGORIES, DOCS, matches } from "./registry";

interface Props { active?: string; query: string; onQuery: (q: string) => void }

/** Every document grouped by category, with a filter on top. */
export function DocsSidebar({ active, query, onQuery }: Props) {
  const { lang, t } = usePreferences();
  const list = DOCS.filter((d) => matches(d, query));
  const cats = [...new Set(list.map((d) => d.category))];
  return (
    <aside className="side">
      <SearchInput value={query} onChange={onQuery} placeholder={t("search")} />
      {cats.map((c) => (
        <div key={c} className="grp" style={{ "--k": CATEGORIES[c].color } as CSSProperties}>
          <h3>{CATEGORIES[c][lang]}</h3>
          {list.filter((d) => d.category === c).map((d) => (
            <Link key={d.slug} to={"/" + d.slug} className={d.slug === active ? "on" : ""}><b>{d.title[lang]}</b><small className="mono">/{d.slug}</small></Link>
          ))}
        </div>
      ))}
      {!list.length && <p className="none">{t("none")}</p>}
    </aside>
  );
}
