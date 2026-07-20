import type { MetadataRoute } from "next";
import { seoData, siteNavigation } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteNavigation.map((item) => ({
    url: new URL(item.href, seoData.canonicalBaseUrl).toString(),
    changeFrequency: item.href === "/" ? "monthly" : "yearly",
    priority: item.href === "/" ? 1 : item.href === "/book" ? 0.9 : 0.8,
  }));
}
