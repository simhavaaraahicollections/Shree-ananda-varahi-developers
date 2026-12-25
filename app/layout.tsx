import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateOrganizationSchema, generateLocalBusinessSchema, generateWebsiteSchema } from "@/lib/json-ld";
import { constructMetadata } from "@/lib/metadata";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0c0a09",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = constructMetadata({
  title: "Luxury Apartments in Narsingi | 2 & 3 BHK Flats",
  description:
    "Explore luxury 2 & 3 BHK apartments in Narsingi by Shree Ananda Varahi Developers. Spacious 1,200–1,750 Sq. Ft. homes with modern amenities. Enquire now for pricing and availability.",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = generateOrganizationSchema();
  const businessSchema = generateLocalBusinessSchema();
  const websiteSchema = generateWebsiteSchema();

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.jpeg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/favicon.jpeg" />
        <JsonLd data={[orgSchema, businessSchema, websiteSchema]} />
      </head>
      <body className="bg-stone-950 text-stone-200 antialiased selection:bg-amber-500 selection:text-stone-950 flex flex-col min-h-screen">
        <SiteHeader />
        <main className="flex-grow pt-20">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
