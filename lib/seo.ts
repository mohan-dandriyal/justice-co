import { common as brand } from "@/data/template-app.json";
import type { Metadata } from "next";
import type { PageContent } from "@/types/content";

export const siteUrl = process.env.SITE_URL || "http://localhost:3000";
export const isPublic = Boolean(process.env.SITE_URL && process.env.SITE_INDEXING === "true");

export function pageMetadata(page: PageContent, path: string): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${page.title} | ${brand.name}`,
      description: page.description,
      url: path,
      images: [{ url: page.image.src, alt: page.image.alt }],
    },
  };
}
