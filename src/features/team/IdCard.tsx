import type { CSSProperties } from "react";
import { usePreferences } from "@/app/PreferencesProvider";
import { dirOf, translate } from "@/lib/i18n";
import type { Member } from "@/types";
import { Photo } from "./Person";
import { barcode, memberCode } from "./registry";

/** The lower part of the emblem: two road bands crossing, as on the Authority's employee card. */
const Roads = () => (
  <svg className="roads" viewBox="0 0 300 200" aria-hidden="true">
    <path className="band" d="M-24 2 L186 176" /><path className="dash" d="M-24 2 L186 176" />
    <path className="gap" d="M324 2 L114 176" /><path className="band" d="M324 2 L114 176" /><path className="dash" d="M324 2 L114 176" />
  </svg>
);

interface Props { member: Member; index: number }

/** Card front, laid out like the Authority's employee ID: photo on the emblem, both names, position, number. */
export function CardFront({ member: m, index }: Props) {
  const { lang, other, t } = usePreferences();
  return (
    <>
      <span className="org" dir={dirOf(lang)}><b>{t("orgName")}</b><span>{translate(other, "orgName")}</span></span>
      <span className="portrait" style={{ "--tone": m.tone } as CSSProperties}><span className="arch"><Photo member={m} /></span><Roads /></span>
      <b className="nar" lang={lang} dir={dirOf(lang)}>{m.name[lang]}</b>
      <span className="nen" lang={other} dir={dirOf(other)}>{m.name[other]}</span>
      <b className="rar" lang={lang} dir={dirOf(lang)}>{m.role[lang]}</b>
      <span className="ren" lang={other} dir={dirOf(other)}>{m.role[other]}</span>
      <span className="idn mono">{memberCode(index)}</span>
    </>
  );
}

export function CardBack({ member: m, index }: Props) {
  const { lang, other, t } = usePreferences();
  return (
    <>
      <svg className="pat" viewBox="0 0 240 360" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-10 250 L120 150 L250 250 V290 L120 190 L-10 290Z M-10 320 L120 220 L250 320 V360 L120 260 L-10 360Z" />
        <path className="g" d="M150 -10 L250 70 V100 L120 -10Z M200 -10 L250 30 V55 L170 -10Z" />
      </svg>
      <span className="org" dir={dirOf(lang)}><b>{t("hubName")}</b><span>{translate(other, "hubName")}</span></span>
      <span className="bk"><b lang={lang} dir={dirOf(lang)}>{m.name[lang]}</b><span lang={other} dir={dirOf(other)}>{m.name[other]}</span></span>
      <span className="bk2"><span className="mono">/team/{m.id}</span><span className="barcode" aria-hidden="true">{barcode(m.id).map((w, k) => <i key={k} style={{ width: w + "px" }} />)}</span><span className="mono big">{memberCode(index)}</span></span>
    </>
  );
}
