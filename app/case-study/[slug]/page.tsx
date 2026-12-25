import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema, generateProjectSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ArrowLeft, MapPin, Check, Building, Layers } from "lucide-react";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return constructMetadata({
    title: `${project.name} Case Study | Pinnacle Living Design`,
    description: project.short,
    image: project.image,
    path: `/case-study/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Portfolio", url: "/portfolio" },
    { name: project.name, url: `/case-study/${project.slug}` },
  ]);
  const projectSchema = generateProjectSchema(project);

  return (
    <>
      <JsonLd data={[breadcrumbSchema, projectSchema]} />

      {/* Header Banner */}
      <section className="relative py-20 bg-stone-950 border-b border-stone-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </Link>
          <div className="flex flex-wrap gap-3 items-center">
            <Badge variant="accent">{project.status}</Badge>
            <Badge variant="outline" className="text-stone-300 border-stone-700">{project.category}</Badge>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-4xl">
            {project.name}
          </h1>
          <div className="flex items-center gap-2 text-amber-400 text-sm font-medium">
            <MapPin className="w-4 h-4" />
            <span>{project.location}</span>
          </div>
        </div>
      </section>

      {/* Hero Image Showcase */}
      <section className="relative h-[480px] sm:h-[600px] w-full bg-stone-950 border-b border-stone-900">
        <Image
          src={project.image}
          alt={project.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
      </section>

      {/* Project Breakdown */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left Column: Description & Highlights */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-stone-100">Project Overview</h2>
              <p className="text-stone-300 text-base leading-relaxed font-light">
                {project.description}
              </p>
            </div>

            {/* Configurations */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-bold text-stone-100">Available Configurations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.configurations.map((config, idx) => (
                  <div key={idx} className="p-5 rounded-xl bg-stone-950 border border-stone-800 space-y-2">
                    <h4 className="font-serif text-base font-bold text-amber-400">{config.name}</h4>
                    <span className="text-sm font-semibold text-stone-100 block">{config.area}</span>
                    <span className="text-xs text-stone-400 block">{config.note}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Highlights */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-bold text-stone-100">Architectural Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-stone-950 border border-stone-800 text-stone-300 text-sm">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Construction Progress */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-bold text-stone-100">Construction Milestone Status</h3>
              <div className="space-y-4 bg-stone-950 p-6 rounded-2xl border border-stone-800">
                {project.progress.map((prog, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-stone-300">
                      <span>{prog.label}</span>
                      <span className="text-amber-400">{prog.value}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-stone-900 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-1000"
                        style={{ width: `${prog.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Stats & Contact Sidebar */}
          <div className="space-y-8">
            <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-stone-100 border-b border-stone-800 pb-4">
                Key Parameters
              </h3>
              <div className="space-y-4">
                {project.stats.map((stat) => (
                  <div key={stat.label} className="flex justify-between items-center text-sm">
                    <span className="text-stone-400">{stat.label}</span>
                    <span className="font-semibold text-amber-400">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Highlights */}
            <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
              <h3 className="font-serif text-xl font-bold text-stone-100 border-b border-stone-800 pb-4">
                Location Connectivity
              </h3>
              <div className="space-y-3">
                {project.nearby.map((loc, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-stone-300">{loc.name}</span>
                    <span className="text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">{loc.distance}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Book Site Visit Form */}
            <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-stone-100">
                Book Site Visit for {project.name}
              </h3>
              <EnquiryForm defaultProject={project.name} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
