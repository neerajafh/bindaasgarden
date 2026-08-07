import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { absoluteUrl } from "@/lib/utils";

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path = "",
  image,
  type = "website",
  noIndex = false,
}: BuildMetadataOptions = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE.site_name}`
    : SITE.seo_default_title;
  const desc = description || SITE.seo_default_description;
  const url = absoluteUrl(path);
  const ogImage = image || absoluteUrl("/og-default.jpg");

  return {
    title: fullTitle,
    description: desc,
    metadataBase: new URL(absoluteUrl()),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE.site_name,
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LandscapingBusiness",
    name: SITE.site_name,
    description: SITE.seo_default_description,
    url: absoluteUrl(),
    telephone: SITE.contact_phone,
    email: SITE.contact_email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.contact_address,
      addressCountry: "IN",
    },
    sameAs: [
      SITE.social_instagram,
      SITE.social_facebook,
      SITE.social_youtube,
    ],
    slogan: SITE.tagline,
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(post: {
  title: string;
  excerpt: string;
  cover_image: string;
  published_at?: string;
  author?: { name: string };
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.cover_image,
    datePublished: post.published_at,
    author: {
      "@type": "Person",
      name: post.author?.name || SITE.site_name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.site_name,
    },
    mainEntityOfPage: absoluteUrl(post.path),
  };
}
