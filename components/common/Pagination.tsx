export function Pagination({
  page,
  total,
  onChange,
  label,
  pageLabel,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
  label: string;
  pageLabel: string;
}) {
  if (total <= 1) return null;
  return (
    <nav className="pagination" aria-label={label}>
      {Array.from({ length: total }, (_, index) => index + 1).map((number) => (
        <button
          type="button"
          key={number}
          aria-current={number === page ? "page" : undefined}
          aria-label={`${pageLabel} ${number}`}
          onClick={() => onChange(number)}
        >
          {String(number).padStart(2, "0")}
        </button>
      ))}
    </nav>
  );
}
