import { usePreferences } from "@/app/PreferencesProvider";
import { SignCard } from "@/components/road/SignCard";
import type { Doc } from "@/types";
import { categoryOf } from "./registry";

export function DocSign({ doc, compact }: { doc: Doc; compact?: boolean }) {
  const { lang, other, t } = usePreferences();
  return (
    <SignCard to={"/" + doc.slug} tab={categoryOf(doc)[lang]} title={doc.title[lang]} altTitle={doc.title[other]} altLang={other}
      summary={doc.summary[lang]} path={"/" + doc.slug} note={`${t("updated")} ${doc.updated}`} compact={compact} />
  );
}
