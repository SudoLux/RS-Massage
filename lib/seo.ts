import type { Metadata } from "next";
import { seoData, type SiteRoute } from "@/content/site";

export function buildPageMetadata(route: SiteRoute): Metadata {
  const page = seoData.routes[route];
  const canonical = new URL(page.path, seoData.canonicalBaseUrl).toString();

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
    },
  };
}
