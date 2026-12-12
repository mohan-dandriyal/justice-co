import {
  practiceAreas as practice,
  practiceAreaDetails as practiceDetails,
  attorneys,
  attorneyDetails,
  caseStudies as cases,
  caseStudyDetails as caseDetails,
  blog,
  blogDetails,
} from "@/data/template-app.json";
import type { Collection, Detail, Entry } from "@/types/content";

export const directories = {
  "practice-areas": { collection: practice, details: practiceDetails },
  attorneys: { collection: attorneys, details: attorneyDetails },
  "case-studies": { collection: cases, details: caseDetails },
  blog: { collection: blog, details: blogDetails },
} satisfies Record<string, { collection: Collection; details: Detail[] }>;

export type Directory = keyof typeof directories;

export function detailFor(directory: Directory, slug: string) {
  const { collection, details } = directories[directory];
  const entry: Entry | undefined = collection.items.find((item) => item.slug === slug);
  const detail: Detail | undefined = details.find((item) => item.slug === slug);
  return entry && detail ? { entry, detail } : undefined;
}

export function slugsFor(directory: Directory) {
  return directories[directory].collection.items.map(({ slug }) => ({ slug }));
}
