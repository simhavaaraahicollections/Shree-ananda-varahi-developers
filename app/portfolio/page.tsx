import React from "react";
import { projects } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { PortfolioSection } from "@/components/sections/PortfolioSection";

export const metadata = constructMetadata({
  title: "Projects & Portfolio | Pinnacle Living Design",
  description: "Explore ongoing 2 & 3 BHK luxury apartments in Kollur, HMDA villa plots in Shadnagar, and delivered residential landmarks across Hyderabad.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Portfolio", url: "/portfolio" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="py-20 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="accent">Complete Residential Portfolio</Badge>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-4xl mx-auto">
            Apartments, Villa Layouts & Delivered Landmarks
          </h1>
          <p className="text-stone-300 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Every development is planned before sales open — featuring underground infrastructure, generous open spaces, and clear HMDA/RERA titles.
          </p>
        </div>
      </section>

      <section className="py-24 bg-stone-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioSection projects={projects} />
        </div>
      </section>
    </>
  );
}
