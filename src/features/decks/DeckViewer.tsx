import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { HubLayout } from "@/components/layout/HubLayout";
import { EmbeddedPage, ViewerLayout } from "@/components/layout/ViewerLayout";
import { NotFound } from "@/components/ui";
import { Deck, type DeckDefinition } from "@/features/deck";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { deckLoader, deckUrl, findDeck } from "./registry";

/**
 * /presentations/:slug
 * A scene-engine deck (a folder under the project's decks/) plays full-window.
 * A standalone HTML deck (decks.json → src) opens inside the hub's viewer.
 */
export default function DeckViewer() {
  const { lang, t } = usePreferences();
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const deck = findDeck(slug);
  const load = deck && !deck.src ? deckLoader(slug) : undefined;
  const [definition, setDefinition] = useState<DeckDefinition>();
  useDocumentTitle(deck?.title[lang], t("brand"));

  useEffect(() => {
    let current = true;
    setDefinition(undefined);
    load?.().then((d) => { if (current) setDefinition(d); });
    return () => { current = false; };
  }, [load]);

  const src = deck && deckUrl(deck);
  if (!deck || (!src && !load)) return <HubLayout><NotFound title={t("missing")} path={"/presentations/" + slug} backTo="/presentations" backLabel={t("decks")} /></HubLayout>;
  if (src) {
    return (
      <HubLayout>
      <ViewerLayout backTo="/presentations" backLabel={t("decks")} title={deck.title[lang]} path={"/presentations/" + deck.slug} external={{ href: src, label: t("standalone") }}>
        <EmbeddedPage src={src} title={deck.title[lang]} />
      </ViewerLayout>
      </HubLayout>
    );
  }
  return definition ? <Deck definition={definition} onExit={() => navigate("/presentations")} /> : null;
}
