import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { BusinessJsonLd } from "@/components/json-ld";
import { RevealManager } from "@/components/interactive";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { seoData } from "@/content/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export function generateMetadata(): Metadata {
  const socialImage = new URL(
    seoData.openGraph.image,
    seoData.canonicalBaseUrl,
  ).toString();

  return {
    metadataBase: new URL(seoData.canonicalBaseUrl),
    title: {
      default: seoData.defaultTitle,
      template: seoData.titleTemplate,
    },
    description: seoData.defaultDescription,
    applicationName: seoData.openGraph.siteName,
    alternates: {
      canonical: seoData.canonicalBaseUrl,
    },
    openGraph: {
      type: "website",
      locale: seoData.openGraph.locale,
      siteName: seoData.openGraph.siteName,
      title: seoData.defaultTitle,
      description: seoData.defaultDescription,
      url: seoData.canonicalBaseUrl,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: seoData.openGraph.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.defaultTitle,
      description: seoData.defaultDescription,
      images: [socialImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f7f1e8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.variable}>
        <SiteHeader />
        {children}
        <SiteFooter />
        <BusinessJsonLd />
        <RevealManager />
      </body>
    </html>
  );
}
