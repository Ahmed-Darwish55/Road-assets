import type { CSSProperties, ReactNode } from "react";
import { usePreferences } from "@/app/PreferencesProvider";
import { Arrow } from "@/components/ui";
import type { Member, TimelineItem } from "@/types";
import { Photo } from "./Person";
import { TEAM, memberCode, periodOf } from "./registry";

const Section = ({ title, children }: { title: string; children: ReactNode }) => <section><h3>{title}</h3>{children}</section>;

function Timeline({ items }: { items: TimelineItem[] }) {
  const { lang } = usePreferences();
  return (
    <ol className="tl">{items.map((x, k) => (<li key={k}><b>{x.title[lang]}</b><small className="mono">{periodOf(x, lang)}</small><span>{x.place[lang]}</span>{x.note && <p>{x.note[lang]}</p>}</li>))}</ol>
  );
}

/** Label and value rows (languages, contact). */
const KeyValues = ({ rows }: { rows: { key: string; value: string; mono?: boolean }[] }) => (
  <div className="kv">{rows.map((r, k) => (<div key={k}><span>{r.key}</span><b className={r.mono ? "mono" : ""}>{r.value}</b></div>))}</div>
);

interface Props { member: Member; index: number; onStep: (step: number) => void }

/** The CV sheet beside the figure. */
export function Cv({ member: m, index, onStep }: Props) {
  const { lang, other, t } = usePreferences();
  return (
    <article className="cv" style={{ "--tone": m.tone } as CSSProperties}>
      <header>
        <svg className="pat" viewBox="0 0 400 120" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><path d="M250 -20 L330 60 L250 140 H290 L370 60 L290 -20Z M320 -20 L400 60 L320 140 H360 L440 60 L360 -20Z" /></svg>
        <span className="cvphoto"><Photo member={m} /></span>
        <div>
          <span className="eyebrow">{t("cv")} · <span className="mono">{memberCode(index)}</span>{m.demo && <i className="demo">{t("demoTag")}</i>}</span>
          <h2>{m.name[lang]}</h2>
          <span className="alt" lang={other}>{m.name[other]}</span>
          <p className="role">{m.role[lang]}</p>
        </div>
      </header>
      <div className="cvbody">
        <div className="main">
          <Section title={t("about")}><p>{m.summary[lang]}</p></Section>
          <Section title={t("exp")}><Timeline items={m.experience} /></Section>
          <Section title={t("edu")}><Timeline items={m.education} /></Section>
        </div>
        <aside>
          <Section title={t("skills")}><div className="bars">{m.skills.map((s) => (<div key={s.name}><span>{s.name}</span><i><u style={{ width: s.level + "%" }} /></i></div>))}</div></Section>
          <Section title={t("langs")}><KeyValues rows={m.languages.map((l) => ({ key: l.name[lang], value: l.level[lang] }))} /></Section>
          <Section title={t("contact")}><KeyValues rows={m.contact.map((c) => ({ key: c.label[lang], value: typeof c.value === "string" ? c.value : c.value[lang], mono: typeof c.value === "string" }))} /></Section>
        </aside>
      </div>
      <div className="pager"><button type="button" onClick={() => onStep(-1)}><Arrow />{t("prev")}</button><span className="mono">{index + 1} / {TEAM.length}</span><button type="button" onClick={() => onStep(1)}>{t("next")}<Arrow /></button></div>
    </article>
  );
}
