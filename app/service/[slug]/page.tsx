import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return constructMetadata({
    title: `${service.title} | Pinnacle Living Design`,
    description: service.shortDescription,
    path: `/service/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.title, url: `/service/${service.slug}` },
  ]);
  const serviceSchema = generateServiceSchema(service);

  return (
    <>
      <JsonLd data={[breadcrumbSchema, serviceSchema]} />

      <section className="py-16 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link href="/services" className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
          </Link>
          <Badge variant="accent">{service.title}</Badge>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-4xl">
            {service.title}
          </h1>
          <p className="text-stone-300 text-lg font-light max-w-3xl leading-relaxed">
            {service.fullDescription}
          </p>
        </div>
      </section>

      {/* Process & Execution Workflow */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Execution Methodology
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              How We Deliver {service.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, idx) => (
              <ScrollReveal key={step.step} delay={idx * 0.1}>
                <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-4 relative h-full">
                  <span className="text-4xl font-serif font-bold text-amber-500/20 block">{step.step}</span>
                  <h3 className="font-serif text-xl font-bold text-stone-100">{step.title}</h3>
                  <p className="text-stone-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Call to Action */}
      <section className="py-24 bg-stone-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-stone-900 p-8 sm:p-12 rounded-3xl border border-stone-800 space-y-8">
          <div className="text-center space-y-3">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">
              Inquire About {service.title}
            </h3>
            <p className="text-stone-400 text-sm">
              Schedule a technical consultation with our engineering and design team.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
