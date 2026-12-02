import type { SVGProps } from "react";

/** Line icons on a 24 grid. Add a path here to get a new icon everywhere. */
const PATHS = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  sidebar: "M4 4h16v16H4zM10 4v16",
  moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
  close: "M6 6l12 12M18 6L6 18",
  flip: "M4 9a8 8 0 0 1 14-3M20 15a8 8 0 0 1-14 3M18 2v4h-4M6 22v-4h4",
  cards: "M4 5h6v6H4zM14 5h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  road: "M9 21 11 3h2l2 18M12 6v2M12 11v2M12 16v2",
} as const;
export type IconName = keyof typeof PATHS | "sun";

interface Props extends SVGProps<SVGSVGElement> { name: IconName; stroked?: boolean }

export function Icon({ name, stroked, ...rest }: Props) {
  const line = stroked ? { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const } : {};
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...rest}>
      {name === "sun" ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" /></> : <path d={PATHS[name]} />}
    </svg>
  );
}

/** The directional arrow used on links and buttons; it mirrors itself in RTL through CSS. */
export const Arrow = () => <Icon name="arrow" className="arw" stroked strokeWidth={2.4} />;
