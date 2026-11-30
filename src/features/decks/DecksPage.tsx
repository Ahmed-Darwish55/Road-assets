import { usePreferences } from "@/app/PreferencesProvider";
import { SignCard } from "@/components/road/SignCard";
import { SignGrid } from "@/components/road/SignGrid";
import { EmptyState, PageHeader } from "@/components/ui";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { DECKS } from "./registry";

const ScreenArt = () => (
  <svg viewBox="0 0 120 96" aria-hidden="true"><rect x="8" y="8" width="104" height="64" rx="8" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="7 7" /><path d="M48 88h24M60 72v16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><path d="M53 30v20l17-10z" fill="var(--gold)" /></svg>
);

export default function DecksPage() {
  const { lang, other, t } = usePreferences();
  useDocumentTitle(t("decks"), t("brand"));
  return (
    <div className="docs">
      <PageHeader title={t("decks")} lead={t("decksLead")} />
      {DECKS.length ? (
        <SignGrid replayKey={lang}>
          {DECKS.map((d) => (
            <SignCard key={d.slug} to={"/presentations/" + d.slug} tab={t("slides", { n: d.slides })} title={d.title[lang]} altTitle={d.title[other]} altLang={other}
              summary={d.summary[lang]} path={"/presentations/" + d.slug} note={`${t("updated")} ${d.updated}`} />
          ))}
        </SignGrid>
      ) : <EmptyState title={t("decksNone")} text={t("decksNoneP")} art={<ScreenArt />} />}
    </div>
  );
}
