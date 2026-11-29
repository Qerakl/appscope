import type { Metadata } from "next";
import { absoluteUrl, site } from "@/config/site";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  type?: "website" | "article";
};

export function buildMetadata({
  title,
  description,
  path,
  ogImage = site.ogImagePath,
  type = "website",
}: SeoInput): Metadata {
  const url = absoluteUrl(path);
  const image = absoluteUrl(ogImage);
  const fullTitle = title.includes(site.siteName)
    ? title
    : `${title} · ${site.siteName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "ru_RU",
      url,
      siteName: site.siteName,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
