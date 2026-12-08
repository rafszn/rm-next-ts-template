import type { Metadata } from "next";

const SITE_NAME = "Platform";
const SITE_URL = "site.com";
const DEFAULT_IMAGE = "https://cdn.site.com/image.png";

type SeoInput = {
  path?: string;
  title?: string;
  image?: string;
  tags?: string[];
  noIndex?: boolean;
  authors?: string[];
  description?: string;
  modifiedTime?: string;
  publishedTime?: string;
  type?: "website" | "article";
};

export function buildMetadata({
  title,
  tags,
  authors,
  path = "/",
  modifiedTime,
  publishedTime,
  noIndex = false,
  type = "website",
  description = "",
  image = DEFAULT_IMAGE,
}: SeoInput): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const url = `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title ?? SITE_NAME,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
            tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
