import { seoData, siteContent } from "@/content/site";

export function BusinessJsonLd() {
  const openingHoursSpecification = siteContent.business.currentAvailability.map(
    (window) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${window.day}`,
      opens: window.opens,
      closes: window.closes,
    }),
  );

  const jsonLd = {
    ...seoData.localBusiness,
    openingHoursSpecification,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
