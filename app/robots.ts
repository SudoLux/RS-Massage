import type { MetadataRoute } from "next";
import { seoData } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${seoData.canonicalBaseUrl}/sitemap.xml`,
  };
}
