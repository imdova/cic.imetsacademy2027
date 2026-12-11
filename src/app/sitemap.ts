import type { MetadataRoute } from "next";
import { PAGES, SITE_URL } from "@/lib/seo";

const LAST_MODIFIED = "2026-12-11";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { path: PAGES.home.path, priority: 1, changeFrequency: "weekly" as const },
    { path: PAGES.diploma.path, priority: 0.9, changeFrequency: "weekly" as const },
    { path: PAGES.about.path, priority: 0.6, changeFrequency: "monthly" as const },
    { path: PAGES.contact.path, priority: 0.6, changeFrequency: "monthly" as const },
  ].map(({ path, ...rest }) => ({ url: `${SITE_URL}${path === "/" ? "" : path}`, lastModified: LAST_MODIFIED, ...rest }));
}
