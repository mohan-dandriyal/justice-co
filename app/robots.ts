import type { MetadataRoute } from "next";
import { isPublic, siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: isPublic ? "/" : undefined,
      disallow: isPublic ? "/api/" : "/",
    },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
