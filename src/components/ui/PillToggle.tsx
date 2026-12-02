import type { ReactNode } from "react";

export interface PillOption<T extends string> { value: T; content: ReactNode; label?: string }

interface Props<T extends string> {
  /** Styles the pill: "lang" or "theme". */
  kind: string;
  label: string;
  value: T;
  /** Exactly two options; the knob sits under the second when `flipped`. */
  options: [PillOption<T>, PillOption<T>];
  flippedClass: string;
  onChange: (value: T, button: HTMLButtonElement) => void;
}

/** A two-way switch with a sliding knob. */
export function PillToggle<T extends string>({ kind, label, value, options, flippedClass, onChange }: Props<T>) {
  return (
    <div className={`pill ${kind}${value === options[1].value ? " " + flippedClass : ""}`} role="group" aria-label={label}>
      <span className="knob" />
      {options.map((o) => (
        <button key={o.value} type="button" data-m={o.value} aria-label={o.label} aria-pressed={value === o.value} onClick={(e) => onChange(o.value, e.currentTarget)}>{o.content}</button>
      ))}
    </div>
  );
}
