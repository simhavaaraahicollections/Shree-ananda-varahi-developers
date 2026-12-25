import React from "react";
import { jobRoles } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { MapPin, Briefcase, Clock, CheckCircle } from "lucide-react";

export const metadata = constructMetadata({
  title: "Careers & Open Positions | Pinnacle Living Design",
  description: "Join our engineering and architectural design teams. Explore open roles in civil engineering, master planning, and residential site management.",
  path: "/careers",
});

export default function CareersPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Careers", url: "/careers" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="py-20 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="accent">Join Our Craft</Badge>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-3xl mx-auto">
            Build Enduring Communities With Us
          </h1>
          <p className="text-stone-300 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            We are looking for civil engineers, architectural visualizers, and project leads who value precision, quality, and structural integrity.
          </p>
        </div>
      </section>

      <section className="py-24 bg-stone-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">Current Opportunities</Badge>
            <h2 className="text-3xl font-serif font-bold text-stone-100">Open Positions in Hyderabad</h2>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {jobRoles.map((job, idx) => (
              <ScrollReveal key={job.slug} delay={idx * 0.1}>
                <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-900 pb-6">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-stone-100">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400 mt-2">
                        <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-amber-400" />{job.department}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-amber-400" />{job.location}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-amber-400" />{job.type} ({job.experience})</span>
                      </div>
                    </div>
                    <Button variant="secondary" className="rounded-full shrink-0">
                      Apply for Position
                    </Button>
                  </div>

                  <p className="text-stone-300 text-sm leading-relaxed">{job.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-stone-900/60 p-6 rounded-xl border border-stone-800">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Key Responsibilities</h4>
                      <ul className="space-y-1.5 text-xs text-stone-300">
                        {job.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Requirements</h4>
                      <ul className="space-y-1.5 text-xs text-stone-300">
                        {job.requirements.map((req, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
