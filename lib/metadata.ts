import type { Metadata } from "next";
import { company } from "@/lib/data";

interface MetaOptions {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  path?: string;
}

export function constructMetadata({
  title,
  description,
  keywords = [
    "Luxury apartments in Narsingi",
    "2 BHK flats in Narsingi",
    "3 BHK flats in Narsingi",
    "Apartments for sale in Narsingi",
    "Flats for sale in Narsingi",
    "New apartments in Narsingi",
    "Luxury flats in Hyderabad",
    "Residential projects in Narsingi",
    "Shree Ananda Varahi Developers",
    "Apartments near Narsingi Hyderabad",
  ],
  image = "/images/hero.jpg",
  noIndex = false,
  path = "",
}: MetaOptions): Metadata {
  const url = `${company.url}${path}`;
  const fullTitle = `${title} | ${company.name}`;

  return {
    title: fullTitle,
    description,
    keywords,
    authors: [{ name: company.name, url: company.url }],
    creator: company.name,
    publisher: company.name,
    metadataBase: new URL(company.url),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: company.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
      creator: "@shreeanandavarahi",
    },
    icons: {
      icon: [
        { url: "/favicon.jpeg", type: "image/jpeg" },
      ],
      shortcut: "/favicon.jpeg",
      apple: "/favicon.jpeg",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
