import type { TextSection } from "@/types/content";

export function TableOfContents({ sections, title }: { sections: TextSection[]; title: string }) {
  return (
    <nav className="table-of-contents" aria-label={title}>
      <h2>{title}</h2>
      <ol>
        {sections.map(({ heading }, index) => (
          <li key={heading}>
            <a href={`#section-${index + 1}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TextSections({
  sections,
  numbered = false,
}: {
  sections: TextSection[];
  numbered?: boolean;
}) {
  return (
    <div className="prose-sections">
      {sections.map(({ heading, text }, index) => (
        <section key={heading} id={`section-${index + 1}`}>
          <h2>
            {numbered && <span className="prose-number">{index + 1}.</span>}
            {heading}
          </h2>
          <p>{text}</p>
        </section>
      ))}
    </div>
  );
}
