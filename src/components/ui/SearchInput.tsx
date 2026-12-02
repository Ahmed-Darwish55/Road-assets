interface Props { value: string; onChange: (value: string) => void; placeholder: string }

export const SearchInput = ({ value, onChange, placeholder }: Props) => (
  <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
);
