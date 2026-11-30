import { useParams } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { EmbeddedPage, ViewerLayout } from "@/components/layout/ViewerLayout";
import { NotFound } from "@/components/ui";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { deckUrl, findDeck } from "./registry";

export default function DeckViewer() {
  const { lang, t } = usePreferences();
  const { slug } = useParams();
  const deck = findDeck(slug);
  useDocumentTitle(deck?.title[lang], t("brand"));
  if (!deck) return <NotFound title={t("missing")} path={"/presentations/" + slug} backTo="/presentations" backLabel={t("decks")} />;
  const src = deckUrl(deck);
  return (
    <ViewerLayout backTo="/presentations" backLabel={t("decks")} title={deck.title[lang]} path={"/presentations/" + deck.slug} external={{ href: src, label: t("standalone") }}>
      <EmbeddedPage src={src} title={deck.title[lang]} />
    </ViewerLayout>
  );
}
