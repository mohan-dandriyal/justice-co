import { blog } from "@/data/template-app.json";
import { EntryCard } from "@/components/common/EntryCard";
import type { Entry } from "@/types/content";

export function BlogCard({ entry }: { entry: Entry }) {
  return <EntryCard entry={entry} base="blog" action={blog.action} />;
}
