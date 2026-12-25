import React from "react";
import Link from "next/link";
import { pricingTiers } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Check, ShieldCheck } from "lucide-react";

export const metadata = constructMetadata({
  title: "Pricing & Residential Allocations | Pinnacle Living Design",
  description: "Transparent price breakdowns for 2 BHK, 3 BHK luxury residences, and HMDA villa plots. No hidden charges or unexpected handover fees.",
  path: "/pricing",
});

export default function PricingPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Pricing", url: "/pricing" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="py-20 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="accent">Transparent Investment</Badge>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-3xl mx-auto">
            Clear Pricing, Zero Hidden Fees
          </h1>
          <p className="text-stone-300 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            All prices are fully itemized upfront, detailing base price, car parking, amenities fee, legal documentation, and taxes.
          </p>
        </div>
      </section>

      <section className="py-24 bg-stone-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, idx) => (
              <ScrollReveal key={tier.name} delay={idx * 0.1}>
                <div
                  className={`p-8 rounded-3xl bg-stone-950 border transition-all flex flex-col justify-between h-full relative ${
                    tier.popular
                      ? "border-amber-500 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500/50"
                      : "border-stone-800"
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <Badge variant="secondary" className="bg-amber-500 text-stone-950 px-3 py-1 font-bold">
                        Most Enquired Allocation
                      </Badge>
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-stone-100">{tier.name}</h3>
                      <p className="text-stone-400 text-xs mt-1">{tier.description}</p>
                    </div>

                    <div className="py-4 border-y border-stone-800 space-y-1">
                      <span className="text-3xl font-serif font-bold text-amber-400 block">{tier.price}</span>
                      <span className="text-xs text-stone-400 block">{tier.period}</span>
                    </div>

                    <ul className="space-y-3 text-sm text-stone-300">
                      {tier.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <Button
                      asChild
                      variant={tier.popular ? "secondary" : "outline"}
                      className={`w-full rounded-full ${!tier.popular && "border-stone-700 bg-stone-900 text-stone-200"}`}
                    >
                      <Link href="/contact">{tier.ctaText}</Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-2xl bg-stone-950 border border-stone-800 max-w-3xl mx-auto flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 text-amber-400 shrink-0 mt-1" />
            <div className="space-y-1 text-sm text-stone-300">
              <h4 className="font-serif text-base font-bold text-stone-100">Nationalized Bank Loan Approval Guarantee</h4>
              <p className="text-stone-400 font-light">
                All projects are pre-approved by SBI, HDFC, ICICI, and Axis Bank. Our finance concierge manages complete documentation for effortless loan processing.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center max-w-2xl mx-auto">
            <p className="text-xs text-amber-400/90 font-medium leading-relaxed">
              *Terms & Conditions Apply. All prices, rates, GST, registration fees, and floor plan availability are subject to Terms & Conditions and developer confirmation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
