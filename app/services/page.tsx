import React from "react";
import Link from "next/link";
import Image from "next/image";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  CheckCircle2,
  Phone,
  Building,
  Sparkles,
  MapPin,
  ShieldCheck,
  Dumbbell,
  TreePine,
  Shield,
  Zap,
  Car,
  Video,
  Droplets,
  Flame,
  ArrowRight,
  PartyPopper,
  Sparkle,
  Home,
  Heart,
  Check,
  FileText,
  Gift,
  Sun,
  Compass,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Project Overview | Ongoing & Completed Projects | Shree Ananda Varahi Developers",
  description:
    "Explore ongoing and completed residential landmarks by Shree Ananda Varahi Developers & Platinum Projects: Platinum Vista (Manikonda), Platinum Avenue (Patancheru), Yaadaadri Nestila (Bahadurpally), Vinayakas Serene Meadows (Narsingi), Ayodhya Villas (Kollur), and MAA Srinivasam (Isnapur).",
  path: "/services",
});

export default function ServicesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Project Overview", url: "/services" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-stone-950 border-b border-stone-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="accent">Shree Ananda Varahi Developers & Platinum Projects</Badge>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-4xl mx-auto leading-tight">
            Our Residential Project Overview
          </h1>
          <p className="text-xl sm:text-2xl font-serif text-amber-400 font-semibold">
            Ongoing & Completed Residential Landmarks Across Hyderabad
          </p>
          <p className="text-stone-300 text-base sm:text-lg font-light max-w-3xl mx-auto leading-relaxed">
            Explore our curated portfolio of ongoing development projects and successfully delivered completed landmarks across West Hyderabad — Manikonda, Patancheru, Narsingi, Kollur, Bahadurpally & Isnapur.
          </p>

          {/* Group Navigation Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="#ongoing-projects"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-bold hover:bg-emerald-500/30 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>🚀 Ongoing Projects (3)</span>
            </a>
            <a
              href="#completed-projects"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-stone-900 border border-stone-800 text-stone-200 text-sm font-bold hover:border-amber-500/40 hover:text-amber-400 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>✨ Completed Projects (3)</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION A: ONGOING PROJECTS */}
      {/* ========================================================================= */}
      <section id="ongoing-projects" className="py-24 bg-stone-900/60 border-b border-stone-800 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Ongoing Developments</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Ongoing Projects
            </h2>
            <p className="text-stone-400 text-sm sm:text-base font-light max-w-2xl mx-auto">
              Premium active residential developments featuring TS-RERA approvals, low-density planning, and high-growth West Hyderabad locations.
            </p>
          </div>

          {/* ONGOING PROJECT 1: Vinayakas Serene Meadows (Narsingi) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-b border-stone-800/80 pb-20">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                  TS-RERA Approved: P02400008573
                </Badge>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
                  Ongoing Development
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Vinayakas Serene Meadows
              </h3>
              <p className="text-amber-400 font-serif italic text-lg sm:text-xl">
                "Boutique Low-Density Luxury in Prime Narsingi"
              </p>

              <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  <strong>Vinayakas Serene Meadows</strong> is a boutique TS-RERA approved project offering 30 exclusive <strong>2 & 3 BHK luxury residences (1,200 – 1,750 sq.ft)</strong> on 0.41 Acres in prime Narsingi.
                </p>
                <p>
                  Features vitrified tile flooring, black granite kitchen counter, Pooja room, closed car parking, 24x7 water supply, rainwater harvesting, and fire fighting systems under TS-RERA registration P02400008573.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30">
                  <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">2 & 3 BHK Layouts</span>
                  <span className="text-2xl font-serif font-bold text-stone-100 block mt-1">1,200 – 1,750 SFT</span>
                </div>
                <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Location</span>
                  <span className="text-xl font-serif font-bold text-amber-400 block mt-1">Narsingi, Hyd</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold">
                  <Link href="/projects/vinayakas-serene-meadows" className="gap-2">
                    <span>Explore Serene Meadows Plans</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/vinayakas-serene-meadows-elevation.jpg"
                  alt="Vinayakas Serene Meadows Narsingi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* ONGOING PROJECT 2: Vedamsa MAA Srinivasam (Isnapur) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-b border-stone-800/80 pb-20">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                  Isnapur, Mumbai Highway
                </Badge>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
                  Ongoing Development
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Vedamsa MAA Srinivasam
              </h3>
              <p className="text-amber-400 font-serif italic text-lg sm:text-xl">
                "Where Luxury Meets Nature — 15,000 Sq. Ft. Clubhouse"
              </p>

              <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  <strong>Vedamsa MAA Srinivasam</strong> is located in the upcoming Isnapur Municipality on Mumbai Highway, offering a harmonious blend of luxury and nature.
                </p>
                <p>
                  Features 3 Center Parks, a grand 15,000 Sq. Ft. Clubhouse with indoor pool, AC gymnasium, banquets, and EV charging points in every parking space.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30">
                  <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">Configurations</span>
                  <span className="text-2xl font-serif font-bold text-stone-100 block mt-1">2 & 3 BHK Luxury</span>
                </div>
                <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Clubhouse</span>
                  <span className="text-2xl font-serif font-bold text-amber-400 block mt-1">15,000 Sq. Ft.</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold">
                  <Link href="/projects/maa-srinivasam-isnapur" className="gap-2">
                    <span>Explore MAA Srinivasam Plans</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/maa-srinivasam-clubhouse.jpg"
                  alt="Vedamsa MAA Srinivasam Isnapur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* ONGOING PROJECT 3: Ayodhya Villas (Kollur) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                  Patighanpur, Kollur • By Raja Developers
                </Badge>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
                  Ongoing Villa Community
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Ayodhya Villas
              </h3>
              <p className="text-amber-400 font-serif italic text-lg sm:text-xl">
                "Wake up to Luxury, Surrounded By Nature — Gated Villa Enclave"
              </p>

              <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  <strong>Ayodhya Villas</strong> is a flagship 146-unit luxury villa community featuring <strong>3 BHK Villas with private Theatre Room</strong> (3,520 – 3,558 sq.ft) in Patighanpur, Kollur near ORR Exit Nos 2 & 3.
                </p>
                <p>
                  Proximity to Neopolis, Samashti International School (3 mins), Gaudium, DPS, and Hitech City (30 mins).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30">
                  <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">Villa Configuration</span>
                  <span className="text-2xl font-serif font-bold text-stone-100 block mt-1">3 BHK + Theatre</span>
                </div>
                <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Villa Footprint</span>
                  <span className="text-2xl font-serif font-bold text-amber-400 block mt-1">3,520 – 3,558 SFT</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold">
                  <Link href="/projects/ayodhya-villas" className="gap-2">
                    <span>Explore Ayodhya Villas</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/ayodhya-villas-elevation.png"
                  alt="Ayodhya Villas Patighanpur Kollur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION B: COMPLETED PROJECTS */}
      {/* ========================================================================= */}
      <section id="completed-projects" className="py-24 bg-stone-950 border-b border-stone-900 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-stone-900 border border-stone-800 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Delivered Completed Landmarks</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Completed Projects
            </h2>
            <p className="text-stone-400 text-sm sm:text-base font-light max-w-2xl mx-auto">
              Our track record of completed residential developments delivered with craftsmanship, quality construction, and satisfied homeowners.
            </p>
          </div>

          {/* COMPLETED PROJECT 1: Platinum Vista (Manikonda) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-b border-stone-900 pb-20">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-3 py-1 rounded-full uppercase tracking-wider">
                  ✓ Completed Project
                </span>
                <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                  TS-RERA ID: P02400009101
                </Badge>
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Platinum Vista II Block A
              </h3>
              <p className="text-amber-400 font-serif italic text-lg sm:text-xl">
                "Low-Density Luxury at Lanco Hills Lake, Manikonda"
              </p>

              <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  Developed by <strong>Platinum Projects And Estates</strong>, <strong>Platinum Vista</strong> comprises 10 exclusive <strong>2 BHK luxury units (1,250 – 1,260 SFT)</strong> at Lanco Hills Lake, Manikonda.
                </p>
                <p>
                  Features 100% Vaastu compliance, corporation & borewell water supply, solar power system, solar perimeter fencing, mini gym, and mini indoor games.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Status</span>
                  <span className="text-2xl font-serif font-bold text-emerald-400 block mt-1">Completed</span>
                </div>
                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Location</span>
                  <span className="text-xl font-serif font-bold text-stone-100 block mt-1">Manikonda, Hyd</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold">
                  <Link href="/projects/platinum-vista" className="gap-2">
                    <span>Explore Platinum Vista</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-900">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/platinum-vista-elevation.png"
                  alt="Platinum Vista Manikonda"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* COMPLETED PROJECT 2: Platinum Avenue (Patancheru) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-b border-stone-900 pb-20">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-3 py-1 rounded-full uppercase tracking-wider">
                  ✓ Completed Project
                </span>
                <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                  Patancheru • 60 Units
                </Badge>
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Platinum Avenue I II III IV
              </h3>
              <p className="text-amber-400 font-serif italic text-lg sm:text-xl">
                "Spacious 2 BHK Residential Community in Patancheru"
              </p>

              <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  Developed by <strong>Platinum Projects And Estates</strong>, <strong>Platinum Avenue</strong> features 60 spacious <strong>2 BHK apartments (725 to 1,000 sq.ft)</strong> across 4 standalone blocks in Patancheru, West Hyderabad.
                </p>
                <p>
                  Features 100% Vastu compliance, solar power system, gymnasium, indoor games, passenger lifts, 24x7 CCTV security, and 2km to ORR Exit 3.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Status</span>
                  <span className="text-2xl font-serif font-bold text-emerald-400 block mt-1">Completed</span>
                </div>
                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Location</span>
                  <span className="text-xl font-serif font-bold text-stone-100 block mt-1">Patancheru, Hyd</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold">
                  <Link href="/projects/platinum-avenue" className="gap-2">
                    <span>Explore Platinum Avenue</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-900">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/platinum-avenue-elevation.png"
                  alt="Platinum Avenue Patancheru"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* COMPLETED PROJECT 3: Yaadaadri Nestila (Bahadurpally) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-3 py-1 rounded-full uppercase tracking-wider">
                  ✓ Completed Project
                </span>
                <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                  Bahadurpally 500043
                </Badge>
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Yaadaadri Nestila
              </h3>
              <p className="text-amber-400 font-serif italic text-lg sm:text-xl">
                "Affordable Quality Living in Bahadurpally"
              </p>

              <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  <strong>Yaadaadri Nestila</strong> is a completed standalone tower offering <strong>2 & 3 BHK apartments (1,150 – 1,600 sq.ft)</strong> in Bahadurpally.
                </p>
                <p>
                  Equipped with borewell water supply, generator backup, passenger & service lifts, STP, 24/7 CCTV surveillance, and covered car parking near Tech Mahindra SEZ & Malla Reddy Institutions.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Status</span>
                  <span className="text-2xl font-serif font-bold text-emerald-400 block mt-1">Completed</span>
                </div>
                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800">
                  <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Location</span>
                  <span className="text-xl font-serif font-bold text-stone-100 block mt-1">Bahadurpally, Hyd</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold">
                  <Link href="/projects/yaadaadri-nestila" className="gap-2">
                    <span>Explore Yaadaadri Nestila</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-900">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/yaadaadri-nestila-elevation.png"
                  alt="Yaadaadri Nestila Bahadurpally"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="py-20 bg-stone-900 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Badge variant="accent">Ready to Schedule a Site Visit?</Badge>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
            Find Your Dream Home With Us Today
          </h2>
          <p className="text-stone-300 text-base sm:text-lg font-light max-w-2xl mx-auto">
            Contact our dedicated sales team for personalized project walk-throughs, floor plan consultations, and launch offers.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8">
              <Link href="/contact">Book Personal Site Visit</Link>
            </Button>
            <a
              href="tel:9848448474"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-stone-950 hover:bg-stone-800 text-stone-200 border border-stone-800 text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Direct (984-844-8474)</span>
            </a>
          </div>
          <p className="text-xs text-amber-400/80 font-medium pt-6 max-w-xl mx-auto border-t border-stone-800/80">
            *Terms & Conditions Apply. All project prices, rates, floor plans, and offers are subject to Terms & Conditions and developer policies.
          </p>
        </div>
      </section>
    </>
  );
}
