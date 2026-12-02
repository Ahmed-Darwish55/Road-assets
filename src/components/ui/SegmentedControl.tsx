import type { ReactNode } from "react";
import { pop } from "@/lib/motion";

interface Props<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string; icon?: ReactNode }[];
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({ label, value, options, onChange }: Props<T>) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={(e) => { onChange(o.value); pop(e.currentTarget); }}>{o.icon}{o.label}</button>
      ))}
    </div>
  );
}
