import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  eyebrow?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  eyebrow = "Jai Dhingra",
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false
}: PageMetadata): Metadata {
  const canonical = absoluteUrl(path);
  const ogParams = new URLSearchParams({
    title,
    eyebrow
  });
  const ogImage = absoluteUrl(`/api/og?${ogParams.toString()}`);

  return {
    title,
    description,
    alternates: {
      canonical
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: `${siteConfig.name} — Digital Product Developer`,
      locale: "en_IN",
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.name}`
        }
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {})
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage]
    }
  };
}
