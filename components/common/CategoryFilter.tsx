export function CategoryFilter({
  categories,
  value,
  onChange,
  label,
  allLabel,
}: {
  categories: string[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  allLabel: string;
}) {
  return (
    <div className="category-filter" role="group" aria-label={label}>
      {["", ...categories].map((category) => (
        <button
          type="button"
          key={category || "all"}
          aria-pressed={value === category}
          onClick={() => onChange(category)}
        >
          {category || allLabel}
        </button>
      ))}
    </div>
  );
}
