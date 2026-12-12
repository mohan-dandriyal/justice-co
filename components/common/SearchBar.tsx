import { Search } from "lucide-react";

export function SearchBar({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="search-label">
      <span>{label}</span>
      <span className="search-input">
        <Search size={18} aria-hidden="true" />
        <input type="search" value={value} onChange={(event) => onChange(event.target.value)} />
      </span>
    </label>
  );
}
