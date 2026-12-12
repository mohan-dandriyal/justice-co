"use client";

import { useState } from "react";

export function useDirectoryFilter<T extends { category: string }>(
  entries: T[],
  searchable: (entry: T) => string,
) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const categories = [...new Set(entries.map((entry) => entry.category))].sort();
  const search = query.trim().toLowerCase();
  const results = entries.filter(
    (entry) =>
      (!category || entry.category === category) &&
      searchable(entry).toLowerCase().includes(search),
  );

  return {
    query,
    category,
    page,
    setPage,
    categories,
    results,
    search(value: string) {
      setQuery(value);
      setPage(1);
    },
    filter(value: string) {
      setCategory(value);
      setPage(1);
    },
  };
}
