import { common as brand } from "@/data/template-app.json";
import type { MetadataRoute } from "next";
import { directories } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...brand.links,
    ...brand.resources,
    ...brand.contactMenu,
    ...brand.legal,
    brand.consultation,
    brand.why,
  ].map(({ href }) => href);
  const entries = Object.entries(directories).flatMap(([key, { collection }]) =>
    collection.items.map(({ slug }) => `/${key}/${slug}`),
  );
  return [...pages, ...entries].map((path) => ({ url: new URL(path, siteUrl).href }));
}
