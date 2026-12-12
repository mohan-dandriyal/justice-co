"use client";

import { CategoryFilter } from "./CategoryFilter";
import { FAQAccordion } from "./FAQAccordion";
import { SearchBar } from "./SearchBar";
import { useDirectoryFilter } from "@/hooks/useDirectoryFilter";
import type { Question } from "@/types/content";

export function FAQDirectory({
  items,
  labels,
}: {
  items: Question[];
  labels: {
    search: string;
    category: string;
    allCategories: string;
    question: string;
    questions: string;
    empty: string;
  };
}) {
  const filter = useDirectoryFilter(
    items,
    (item) => `${item.question} ${item.answer} ${item.category}`,
  );

  return (
    <>
      <div className="filter-bar">
        <SearchBar label={labels.search} value={filter.query} onChange={filter.search} />
        <CategoryFilter
          label={labels.category}
          allLabel={labels.allCategories}
          value={filter.category}
          categories={filter.categories}
          onChange={filter.filter}
        />
      </div>
      <p className="result-count" role="status">
        {filter.results.length} {filter.results.length === 1 ? labels.question : labels.questions}
      </p>
      {filter.categories.map((category) => {
        const matches = filter.results.filter((item) => item.category === category);
        return (
          matches.length > 0 && (
            <section className="faq-group" key={`${category}-${filter.query}`}>
              <h2>{category}</h2>
              <FAQAccordion items={matches} defaultOpen={-1} />
            </section>
          )
        );
      })}
      {filter.results.length === 0 && <p className="empty-state">{labels.empty}</p>}
    </>
  );
}
