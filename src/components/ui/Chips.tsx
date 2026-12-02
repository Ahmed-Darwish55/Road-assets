interface Props<T extends string> {
  value: T;
  options: { value: T; label: string; count?: number }[];
  onChange: (value: T) => void;
}

/** Filter chips: one is always selected. */
export function Chips<T extends string>({ value, options, onChange }: Props<T>) {
  return (
    <div className="chips">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>{o.label} {o.count != null && <span className="mono">{o.count}</span>}</button>
      ))}
    </div>
  );
}
