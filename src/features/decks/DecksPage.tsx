import { usePreferences } from "@/app/PreferencesProvider";
import { MediaCard, MediaGrid } from "@/components/media";
import { EmptyState, PageHeader } from "@/components/ui";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { DECKS, deckSlideCount, deckThumb } from "./registry";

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
        <MediaGrid replayKey={lang}>
          {DECKS.map((d) => (
            <MediaCard key={d.slug} to={"/presentations/" + d.slug} image={deckThumb(d)} badge={t("slides", { n: deckSlideCount(d) })}
              title={d.title[lang]} altTitle={d.title[other]} altLang={other} summary={d.summary[lang]} note={`${t("updated")} ${d.updated}`} />
          ))}
        </MediaGrid>
      ) : <EmptyState title={t("decksNone")} text={t("decksNoneP")} art={<ScreenArt />} />}
    </div>
  );
}
