import { Suspense, useState } from "react";
import { useParams } from "react-router-dom";
import { usePreferences } from "@/app/PreferencesProvider";
import { EmbeddedPage, ViewerLayout } from "@/components/layout/ViewerLayout";
import { NotFound } from "@/components/ui";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { DocsSidebar } from "./DocsSidebar";
import { REACT_PAGES, docUrl, findDoc } from "./registry";
import { ViewToggle } from "./ViewToggle";

export default function DocViewer() {
  const { lang, t, view } = usePreferences();
  const { slug } = useParams();
  const [query, setQuery] = useState("");
  const doc = findDoc(slug);
  useDocumentTitle(doc?.title[lang], t("brand"));
  if (!doc) return <NotFound title={t("missing")} path={"/" + slug} backTo="/" backLabel={t("home")} />;

  const src = docUrl(doc, lang);
  const Page = REACT_PAGES[doc.slug];
  return (
    <ViewerLayout backTo="/docs" backLabel={t("docs")} title={doc.title[lang]} path={"/" + doc.slug} variant={view} tools={<ViewToggle />}
      external={src ? { href: src, label: t("standalone") } : null}
      aside={view === "sidebar" && <DocsSidebar active={slug} query={query} onQuery={setQuery} />}>
      {src ? <EmbeddedPage src={src} title={doc.title[lang]} /> : Page ? <Suspense fallback={null}><Page lang={lang} /></Suspense> : null}
    </ViewerLayout>
  );
}
