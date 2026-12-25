import React from "react";
import { faqs } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema, generateFaqSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = constructMetadata({
  title: "Frequently Asked Questions | Pinnacle Living Design",
  description: "Find answers regarding HMDA & RERA approvals, construction quality checks, bank loans, payment schedules, and structural warranties.",
  path: "/faq",
});

export default function FaqPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "FAQ", url: "/faq" },
  ]);
  const faqSchema = generateFaqSchema(faqs);

  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  return (
    <>
      <JsonLd data={[breadcrumbSchema, faqSchema]} />

      <section className="py-20 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="accent">Help & Transparency</Badge>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-3xl mx-auto">
            Frequently Asked Questions
          </h1>
          <p className="text-stone-300 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our legal documentation, construction audits, banking pre-approvals, and handover warranties.
          </p>
        </div>
      </section>

      <section className="py-24 bg-stone-900/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {categories.map((category) => {
            const categoryFaqs = faqs.filter((f) => f.category === category);
            return (
              <div key={category} className="space-y-6 bg-stone-950 p-8 rounded-3xl border border-stone-800">
                <h2 className="text-xl font-serif font-bold text-amber-400 border-b border-stone-800 pb-3">
                  {category}
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {categoryFaqs.map((faq, idx) => (
                    <AccordionItem key={idx} value={`item-${category}-${idx}`}>
                      <AccordionTrigger className="text-stone-100 text-left font-serif text-lg">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-stone-300 font-light leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
