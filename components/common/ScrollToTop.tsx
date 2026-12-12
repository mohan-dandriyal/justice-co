import { ArrowUp } from "lucide-react";

export function ScrollToTop({ label }: { label: string }) {
  return (
    <a href="#top" className="back-top">
      {label}
      <span className="back-top-icon" aria-hidden="true">
        <ArrowUp size={15} />
      </span>
    </a>
  );
}
