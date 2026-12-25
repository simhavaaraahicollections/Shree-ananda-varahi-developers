import React from "react";
import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import {
  MapPin,
  CheckCircle2,
  Phone,
  Building,
  ShieldCheck,
  Zap,
  ArrowRight,
  Download,
  ExternalLink,
  School,
  Bus,
  Sun,
  Dumbbell,
  Wifi,
  Droplets,
  Flame,
  Car,
  Gift,
  Check,
  Compass,
  FileText,
  Shield,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Platinum Vista II Block A — 2 BHK Luxury Apartments in Manikonda | TS-RERA Approved",
  description:
    "Explore Platinum Vista II Block A by Platinum Projects And Estates at Lanco Hills Lake, Manikonda, West Hyderabad. TS-RERA Approved (P02400009101). 10 exclusive 2 BHK units (1,250-1,260 sq.ft) starting at ₹83.75 Lacs (₹6,700/sq.ft). Claim benefits worth ₹2 Lacs.",
  image: "/images/platinum-vista-elevation.png",
  path: "/projects/platinum-vista",
});

export default function PlatinumVistaPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Project Overview", url: "/services" },
    { name: "Platinum Vista", url: "/projects/platinum-vista" },
  ]);

  const reraUrl =
    "https://rerait.telangana.gov.in/PrintPreview/PrintPreview?q=l7ORtuwf%252bazReD9IEVrGVcf6lbYE1UJsw%252bsNQWwer7n4sDdq3FL8%252fC8tE3sNMX08S6LFRVRwk3%252f%252fnqv5qa8Z1dpr23pBFT3shuQa6uXjk2cmKK1dsZLXslGTh8%252fJnokvbDiv487woHSKeYX0Oj%252fU9nICnaYyOpIiOflL5vAxJxXJ9zauYQnunw%253d%253d";

  const builderHousingUrl =
    "https://housing.com/buy-projects-by-platinum-projects-and-estates-bid-40624117-Aa0m2in0ri2qixx167p0vhkvxe";

  return (
    <>
      <JsonLd data={[breadcrumbSchema]} />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-stone-950 pt-16 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/platinum-vista-elevation.png"
            alt="Platinum Vista Building Elevation Manikonda"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <ScrollReveal direction="down">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Badge variant="accent" className="px-4 py-1.5 rounded-full border-amber-500/40 bg-amber-500/20 text-amber-300 font-semibold tracking-wider">
                Platinum Projects And Estates
              </Badge>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                TS-RERA Reg No: P02400009101
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-100 tracking-tight leading-[1.1] max-w-5xl mx-auto">
              Platinum Vista II Block A
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="text-2xl sm:text-3xl font-serif text-amber-400 font-semibold max-w-3xl mx-auto">
              2 BHK Luxury Apartments at Lanco Hills Lake, Manikonda
            </p>
          </ScrollReveal>

          {/* Benefit Badge Callout */}
          <ScrollReveal delay={0.18}>
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/20 via-amber-500/20 to-emerald-500/20 border border-amber-500/40 text-amber-300 text-sm font-bold animate-pulse">
              <Gift className="w-4 h-4 text-amber-400" />
              <span>Special Offer: Claim Benefits Worth ₹2 Lacs*</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 backdrop-blur-md text-left">
                <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">2 BHK Starting</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">₹83.75 Lacs*</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Average Price</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-400 block mt-0.5">₹6,700 / sq.ft.*</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Apartment Sizes</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">1,250 – 1,260 SFT</span>
              </div>
            </div>
            <p className="text-[10px] text-amber-400/90 font-medium mt-2">*Terms & Conditions Apply</p>
          </ScrollReveal>

          <ScrollReveal delay={0.25} className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8">
              <a href="#lead-gen">
                <Download className="w-4 h-4 mr-2" />
                Download Brochure & Claim ₹2L Offer
              </a>
            </Button>

            <a
              href={reraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-amber-500/30 text-sm font-semibold transition-all hover:border-amber-400"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Verify TS-RERA Status (P02400009101)</span>
              <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
            </a>
          </ScrollReveal>

          {/* Quick Metrics Bar */}
          <ScrollReveal delay={0.3} className="pt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto border-t border-stone-800/80">
            {[
              { label: "Total Units", val: "10 Units (1 Tower)" },
              { label: "Site Area", val: "0.08 Acres" },
              { label: "Location", val: "Lanco Hills Lake" },
              { label: "Launch Date", val: "Apr, 2023" },
              { label: "Status", val: "Ready to Move" },
              { label: "Avg. Rate", val: "₹6,700 / SFT" },
            ].map((m, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-stone-900/80 border border-stone-800/80 text-center space-y-1">
                <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-medium">{m.label}</span>
                <span className="font-serif text-sm sm:text-base font-bold text-amber-400 block">{m.val}</span>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 2. PROJECT OVERVIEW & BUILDER SPOTLIGHT */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                  Low-Density Low-Rise Living
                </Badge>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase">
                  Only 10 Exclusive Flats
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Platinum Vista Overview
              </h2>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Developed by <strong>Platinum Projects And Estates</strong>, <strong>Platinum Vista II Block A</strong> is an exclusive low-density residential address spanning <strong>0.08 Acres</strong> with just <strong>10 luxury 2 BHK apartments</strong> at Lanco Hills Lake, Manikonda.
              </p>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Every unit is <strong>100% Vaastu Compliant</strong> and meticulously crafted with <strong>1,250 to 1,260 sq.ft</strong> of super built-up space (787 sqft carpet area). Featuring dual water supply (Corporation & Borewell), solar power system, solar perimeter fencing, mini gym, mini indoor games, and closed car parking.
              </p>

              {/* Developer Info Box */}
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Telangana RERA ID:</span>
                  <a
                    href={reraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 font-bold hover:underline flex items-center gap-1"
                  >
                    <span>P02400009101</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Developer:</span>
                  <a
                    href={builderHousingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-100 font-semibold hover:text-amber-400 flex items-center gap-1"
                  >
                    <span>Platinum Projects And Estates</span>
                    <ExternalLink className="w-3 h-3 text-stone-400" />
                  </a>
                </div>
                <div className="flex items-between justify-between text-sm">
                  <span className="text-stone-400">Project Size:</span>
                  <span className="text-stone-100 font-medium">1 Standalone Tower — 10 Units (0.08 Acres)</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Gallery Image Grid */}
            <ScrollReveal direction="left" className="space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950 group">
                <Image
                  src="/images/platinum-vista-elevation.png"
                  alt="Platinum Vista Elevation Manikonda"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 group">
                  <Image
                    src="/images/platinum-vista-interior.png"
                    alt="Platinum Vista Living Room Interior"
                    fill
                    sizes="(max-width: 1024px) 33vw, 15vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 group">
                  <Image
                    src="/images/platinum-vista-bathroom.png"
                    alt="Platinum Vista Luxury Bathroom"
                    fill
                    sizes="(max-width: 1024px) 33vw, 15vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 group">
                  <Image
                    src="/images/platinum-vista-floorplan.png"
                    alt="Platinum Vista 3D Isometric Floor Plan"
                    fill
                    sizes="(max-width: 1024px) 33vw, 15vw"
                    className="object-contain p-1 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. FLOOR PLAN & ROOM DIMENSIONS */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Unit Floor Plan & Layout
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              2 BHK Luxury Unit Layout (1,250 SFT)
            </h2>
            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              100% Vaastu Compliant 2 BHK design with 787 sq.ft carpet footprint, grand dining area, master bedroom suite, kids room, and private balcony.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* 3D Isometric Render */}
            <ScrollReveal direction="right" className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-stone-100">3D Isometric Floor Plan</h3>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">1,250 – 1,260 SFT • ₹83.75 Lacs onwards</p>
                </div>
                <Badge variant="accent">2 BHK Layout</Badge>
              </div>

              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-stone-800 bg-stone-950 p-2">
                <Image
                  src="/images/platinum-vista-floorplan.png"
                  alt="Platinum Vista 3D Floor Plan Layout"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>

              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-300 space-y-1">
                <span className="text-amber-400 font-bold block">Carpet Area Breakdown:</span>
                <p>Carpet Area: 787 sq.ft. | Builtup Area: 1,125 sq.ft. | Super Builtup: 1,250 – 1,260 sq.ft.</p>
              </div>
            </ScrollReveal>

            {/* Room Dimensions Table */}
            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <h3 className="font-serif text-2xl font-bold text-stone-100 border-b border-stone-800 pb-3">
                Detailed Room Specifications
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Master Bedroom (Bed 1):</span>
                  <span className="text-amber-400 font-bold text-sm block mt-0.5">14&apos; 0&quot; x 10&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Attached Bathroom 1:</span>
                  <span className="text-stone-100 font-bold text-sm block mt-0.5">7&apos; 0&quot; x 4&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Kids Room (Bed 2):</span>
                  <span className="text-amber-400 font-bold text-sm block mt-0.5">10&apos; 7&quot; x 10&apos; 6&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Common Bathroom:</span>
                  <span className="text-stone-100 font-bold text-sm block mt-0.5">7&apos; 0&quot; x 4&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Living Room / Hall:</span>
                  <span className="text-amber-400 font-bold text-sm block mt-0.5">11&apos; 4&quot; x 10&apos; 6&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Dining Area:</span>
                  <span className="text-amber-400 font-bold text-sm block mt-0.5">11&apos; 7&quot; x 15&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Kitchen Space:</span>
                  <span className="text-stone-100 font-bold text-sm block mt-0.5">11&apos; 4&quot; x 8&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Sit-Out Balcony:</span>
                  <span className="text-stone-100 font-bold text-sm block mt-0.5">7&apos; 3&quot; x 3&apos; 6&quot;</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. TOP AMENITIES SECTION */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Top Amenities & Utilities
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Platinum Vista Amenities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { title: "100% Vaastu Compliant", icon: Compass, desc: "Designed according to strict Vaastu guidelines." },
              { title: "Solar Power System", icon: Sun, desc: "Solar powered common area lighting & energy saving." },
              { title: "Solar Perimeter Fencing", icon: ShieldCheck, desc: "Solar powered high-security perimeter fence." },
              { title: "Mini Gym", icon: Dumbbell, desc: "Dedicated fitness space equipped for everyday workouts." },
              { title: "Mini Indoor Games", icon: Building, desc: "Indoor recreation lounge & community space." },
              { title: "Dual Water Supply", icon: Droplets, desc: "Continuous Corporation & Borewell water supply." },
              { title: "24/7 CCTV Surveillance", icon: Shield, desc: "Security camera coverage across entry & common areas." },
              { title: "Generator Power Backup", icon: Zap, desc: "Uninterrupted power supply for elevators & common lights." },
              { title: "Closed Car Parking", icon: Car, desc: "Covered and secured stilt car parking bays." },
              { title: "Sewage Treatment Plant", icon: Droplets, desc: "Ecological wastewater treatment & management." },
              { title: "Rain Water Harvesting", icon: Droplets, desc: "Integrated rainwater recharge pits for conservation." },
              { title: "Fire Fighting System", icon: Flame, desc: "Equipped with fire extinguishers & safety hydrants." },
            ].map((item, idx) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.03}>
                  <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2.5 hover:border-amber-500/40 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-base font-bold text-stone-100">{item.title}</h3>
                    <p className="text-stone-400 text-xs leading-relaxed font-light">{item.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SPECIFICATIONS TABLE */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Material & Technical Specifications
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Platinum Vista Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Floor & Counter */}
            <div className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400 border-b border-stone-800 pb-3">
                Floor & Counter
              </h3>
              <div className="space-y-4 text-xs">
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Living / Dining</span>
                  <span className="text-stone-100 font-semibold">Vitrified Tiles</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Master Bedroom</span>
                  <span className="text-stone-100 font-semibold">Vitrified Tiles</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Other Bedroom</span>
                  <span className="text-stone-100 font-semibold">Vitrified Flooring</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Kitchen</span>
                  <span className="text-stone-100 font-semibold">Vitrified Flooring</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Toilets</span>
                  <span className="text-stone-100 font-semibold">Anti-Skid Ceramic Tiles</span>
                </div>
              </div>
            </div>

            {/* Fittings & Kitchen */}
            <div className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400 border-b border-stone-800 pb-3">
                Fittings & Kitchen
              </h3>
              <div className="space-y-4 text-xs">
                <div className="space-y-1 border-b border-stone-800 pb-2">
                  <span className="text-stone-400 block">Toilet Fittings</span>
                  <span className="text-stone-100 font-semibold block">Branded CP Fittings & Sanitary Ware (EWC), GI/CPVC/PPR Pipes</span>
                </div>
                <div className="space-y-1">
                  <span className="text-stone-400 block">Kitchen Platform</span>
                  <span className="text-stone-100 font-semibold block">Black Granite Platform with Stainless Steel Sink, Jaguar Fittings & Provision for Purifier & Exhaust</span>
                </div>
              </div>
            </div>

            {/* Wall & Ceiling */}
            <div className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400 border-b border-stone-800 pb-3">
                Wall & Paint Finishes
              </h3>
              <div className="space-y-4 text-xs">
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Interior Walls</span>
                  <span className="text-stone-100 font-semibold">Acrylic Paint Smooth Finish</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Exterior Walls</span>
                  <span className="text-stone-100 font-semibold">Standard Weatherproof Paints</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Kitchen Dado</span>
                  <span className="text-stone-100 font-semibold">Ceramic Tiles Dadoing</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Toilet Walls</span>
                  <span className="text-stone-100 font-semibold">Ceramic Tiles up to Lintel</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LOCATION & AROUND THIS PROJECT */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                Manikonda Corridor
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Lanco Hills Lake, Manikonda
              </h2>
              <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
                Situated at <strong>Lanco Hills Lake, Manikonda, West Hyderabad</strong>, placing residents close to repudated schools, transit hubs, IT business parks, and shopping avenues.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <School className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Kairos Global School</span>
                      <span className="text-xs text-stone-400">5 mins drive (2.4 km away)</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">5 mins</span>
                </div>

                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bus className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Sheikpet Nala Passport Office Bus Stop</span>
                      <span className="text-xs text-stone-400">7 mins drive (4.2 km away)</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">7 mins</span>
                </div>
              </div>
            </ScrollReveal>

            {/* RERA Registration Card */}
            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-950 border border-stone-800 space-y-6">
              <div className="space-y-2">
                <Badge variant="accent">Official Registration</Badge>
                <h3 className="font-serif text-2xl font-bold text-stone-100">TS-RERA Approved</h3>
                <p className="text-stone-400 text-xs">Registration Number: P02400009101</p>
              </div>

              <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-3">
                <p className="text-stone-300 text-xs leading-relaxed font-light">
                  Platinum Vista II Block A is registered under Telangana State Real Estate Regulatory Authority (TS-RERA ID: P02400009101).
                </p>
                <a
                  href={reraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:underline pt-1"
                >
                  <span>Click to Preview Official TS-RERA Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 7. LEAD GEN & ENQUIRY FORM */}
      <section id="lead-gen" className="py-24 bg-stone-950 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="accent">Inquire for Platinum Vista</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Book Your 2 BHK Unit & Claim ₹2L Offer
            </h2>
            <p className="text-amber-400 font-serif text-lg font-semibold">
              Starting from ₹83.75 Lacs (1,250 SFT) • Ready to Move in Manikonda
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl">
            <EnquiryForm defaultProject="Platinum Vista" />
          </div>
        </div>
      </section>
    </>
  );
}
