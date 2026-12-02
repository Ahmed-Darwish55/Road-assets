import { usePreferences } from "@/app/PreferencesProvider";
import { Icon, SegmentedControl } from "@/components/ui";
import type { DocsView } from "@/types";

export function ViewToggle() {
  const { t, view, setView } = usePreferences();
  return (
    <SegmentedControl<DocsView> label={t("view")} value={view} onChange={setView}
      options={[{ value: "cards", label: t("cards"), icon: <Icon name="grid" /> }, { value: "sidebar", label: t("sidebar"), icon: <Icon name="sidebar" /> }]} />
  );
}
