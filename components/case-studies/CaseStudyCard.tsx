import { caseStudies as cases } from "@/data/template-app.json";
import { EntryCard } from "@/components/common/EntryCard";
import type { Entry } from "@/types/content";

export function CaseStudyCard({ entry, badge }: { entry: Entry; badge?: string }) {
  return <EntryCard entry={entry} base="case-studies" action={cases.action} badge={badge} />;
}
