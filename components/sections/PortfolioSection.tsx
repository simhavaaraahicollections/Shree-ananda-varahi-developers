"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/types";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MapPin, Building2, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function PortfolioSection({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>("All");

  const filteredProjects = projects.filter((p) => {
    if (filter === "All") return true;
    return p.status === filter;
  });

  return (
    <div className="space-y-10">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {["All", "Ongoing", "Upcoming", "Completed"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              filter === tab
                ? "bg-amber-500 text-stone-950 shadow-md"
                : "bg-stone-900 text-stone-400 border border-stone-800 hover:text-white hover:border-stone-700"
            }`}
          >
            {tab} Projects
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, idx) => (
          <ScrollReveal key={project.slug} delay={idx * 0.1}>
            <div className="group rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 transition-all duration-300 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/5 flex flex-col h-full">
              {/* Image Header with next/image */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-950">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant={project.status === "Ongoing" ? "secondary" : "default"}>
                    {project.status}
                  </Badge>
                  <Badge variant="outline" className="bg-stone-950/80 backdrop-blur-md text-stone-200 border-stone-700">
                    {project.category}
                  </Badge>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-amber-400 font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed line-clamp-3">
                    {project.short}
                  </p>
                </div>

                {/* Key Stats Pill */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-800/80">
                  {project.stats.slice(0, 2).map((stat) => (
                    <div key={stat.label} className="bg-stone-950/60 p-3 rounded-lg border border-stone-800/60">
                      <span className="text-[10px] text-stone-500 uppercase tracking-widest block">{stat.label}</span>
                      <span className="font-semibold text-stone-200 text-sm">{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* Link */}
                <Link
                  href={`/case-study/${project.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group/link pt-2"
                >
                  <span>Explore Case Study & Plans</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
