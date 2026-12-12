"use client";

import { CategoryFilter } from "./CategoryFilter";
import { EntryCard } from "./EntryCard";
import { Pagination } from "./Pagination";
import { RevealGroup, RevealItem } from "./Reveal";
import { SearchBar } from "./SearchBar";
import { AttorneyCard } from "@/components/attorneys/AttorneyCard";
import { PracticeAreaCard } from "@/components/practice-areas/PracticeAreaCard";
import { useDirectoryFilter } from "@/hooks/useDirectoryFilter";
import type { Entry } from "@/types/content";

type Directory = "practice-areas" | "attorneys" | "case-studies" | "blog";

export interface DirectoryLabels {
  search: string;
  category: string;
  allCategories: string;
  result: string;
  results: string;
  empty: string;
  pages: string;
  page: string;
  badge?: string;
}

export function CollectionGrid({
  entries,
  directory,
  action,
  labels,
  pageSize = entries.length || 1,
}: {
  entries: Entry[];
  directory: Directory;
  action: string;
  labels: DirectoryLabels;
  pageSize?: number;
}) {
  const filter = useDirectoryFilter(
    entries,
    (entry) => `${entry.title} ${entry.description} ${entry.category} ${entry.role ?? ""}`,
  );
  const start = (filter.page - 1) * pageSize;
  const visible = filter.results.slice(start, start + pageSize);
  const gridClass =
    directory === "practice-areas"
      ? "practice-grid practice-grid-listing"
      : directory === "attorneys"
        ? "attorney-grid"
        : "card-grid";

  function card(entry: Entry) {
    if (directory === "practice-areas")
      return <PracticeAreaCard entry={entry} action={action} index={entries.indexOf(entry)} />;
    if (directory === "attorneys") return <AttorneyCard entry={entry} action={action} />;
    return <EntryCard entry={entry} base={directory} action={action} badge={labels.badge} />;
  }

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
        {filter.results.length} {filter.results.length === 1 ? labels.result : labels.results}
      </p>
      <RevealGroup
        key={`${filter.query}|${filter.category}|${filter.page}`}
        className={gridClass}
        stagger={0.06}
        amount={0.05}
      >
        {visible.map((entry) => (
          <RevealItem key={entry.slug}>{card(entry)}</RevealItem>
        ))}
      </RevealGroup>
      {visible.length === 0 && <p className="empty-state">{labels.empty}</p>}
      <Pagination
        label={labels.pages}
        pageLabel={labels.page}
        page={filter.page}
        total={Math.ceil(filter.results.length / pageSize)}
        onChange={(page) => {
          filter.setPage(page);
          document
            .querySelector(".filter-bar")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }}
      />
    </>
  );
}
