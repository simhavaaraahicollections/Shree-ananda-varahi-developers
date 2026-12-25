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
  Droplets,
  Video,
  Flame,
  Wrench,
  Bike,
  Shield,
  Layers,
  Sparkles,
  TreePine,
  Check,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Yaadaadri Nestila — 2 & 3 BHK Apartments in Bahadurpally, Hyderabad",
  description:
    "Explore Yaadaadri Nestila in Bahadurpally, Hyderabad (500043). Ready to Move 2 BHK (1,150-1,155 sq.ft, ₹55L-₹57L) & 3 BHK (1,600 sq.ft) apartments featuring 1 standalone tower, borewell water supply, generator backup, STP, and CCTV security.",
  image: "/images/yaadaadri-nestila-elevation.png",
  path: "/projects/yaadaadri-nestila",
});

export default function YaadaadriNestilaPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Project Overview", url: "/services" },
    { name: "Yaadaadri Nestila", url: "/projects/yaadaadri-nestila" },
  ]);

  return (
    <>
      <JsonLd data={[breadcrumbSchema]} />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-stone-950 pt-16 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/yaadaadri-nestila-elevation.png"
            alt="Yaadaadri Nestila Building Elevation Bahadurpally"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <ScrollReveal direction="down">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                Ongoing & Ready to Move
              </span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                ✓ 1 Standalone Tower
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-100 tracking-tight leading-[1.1] max-w-5xl mx-auto">
              Yaadaadri Nestila
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="text-2xl sm:text-3xl font-serif text-amber-400 font-semibold max-w-3xl mx-auto">
              2 & 3 BHK Residential Apartments in Bahadurpally
            </p>
            <p className="text-sm sm:text-base text-stone-300 font-light mt-2">
              Bahadurpally, Hyderabad, Telangana 500043
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 backdrop-blur-md text-left">
                <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">2 BHK Pricing</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">₹55 Lacs – ₹57 Lacs*</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">2 BHK Super Builtup</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-400 block mt-0.5">1,150 – 1,155 SFT</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">3 BHK Footprint</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">1,600 SFT</span>
              </div>
            </div>
            <p className="text-[10px] text-amber-400/90 font-medium mt-2">*Terms & Conditions Apply</p>
          </ScrollReveal>

          <ScrollReveal delay={0.25} className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8">
              <a href="#lead-gen">
                <Download className="w-4 h-4 mr-2" />
                Download Brochure & Plans
              </a>
            </Button>

            <a
              href="tel:9848448474"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-amber-500/30 text-sm font-semibold transition-all hover:border-amber-400"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Direct (984-844-8474)</span>
            </a>
          </ScrollReveal>

          {/* Quick Metrics Bar */}
          <ScrollReveal delay={0.3} className="pt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto border-t border-stone-800/80">
            {[
              { label: "No. of Towers", val: "1 Standalone Tower" },
              { label: "Location", val: "Bahadurpally 500043" },
              { label: "Configurations", val: "2 & 3 BHK" },
              { label: "Water Supply", val: "Borewell & STP" },
              { label: "Status", val: "Ready to Move" },
              { label: "Power Backup", val: "Generator System" },
            ].map((m, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-stone-900/80 border border-stone-800/80 text-center space-y-1">
                <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-medium">{m.label}</span>
                <span className="font-serif text-sm sm:text-base font-bold text-amber-400 block">{m.val}</span>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 2. PROJECT OVERVIEW */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                  Residential Apartment Community
                </Badge>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase">
                  Ready to Move
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                About Yaadaadri Nestila
              </h2>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                When you are looking to move into a popular residential society, <strong>Yaadaadri Nestila</strong> is considered one of the finest addresses around <strong>Bahadurpally, Hyderabad (500043)</strong>.
              </p>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Designed across 1 standalone multi-story building, this community offers well-ventilated <strong>2 BHK (1,150 – 1,155 SFT)</strong> and <strong>3 BHK (1,600 SFT)</strong> apartments. Built with complete safety, continuous water supply, power backup, passenger & service elevators, and dedicated maintenance staff.
              </p>

              {/* Specs Highlight Box */}
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Location Address:</span>
                  <span className="text-stone-100 font-semibold">Bahadurpally, Hyderabad 500043</span>
                </div>
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">2 BHK Pricing:</span>
                  <span className="text-amber-400 font-bold">₹55 Lacs – ₹57 Lacs (West Facing)</span>
                </div>
                <div className="flex items-between justify-between text-sm">
                  <span className="text-stone-400">Building Infrastructure:</span>
                  <span className="text-stone-100 font-medium">1 Tower • Elevator + Service Lift</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Gallery Image Carousel / Stack */}
            <ScrollReveal direction="left" className="space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950 group">
                <Image
                  src="/images/yaadaadri-nestila-elevation.png"
                  alt="Yaadaadri Nestila Front Elevation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 group">
                  <Image
                    src="/images/yaadaadri-nestila-building.png"
                    alt="Yaadaadri Nestila Tower Exterior"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 group">
                  <Image
                    src="/images/yaadaadri-nestila-tower.png"
                    alt="Yaadaadri Nestila Gate & Security Entry"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. FLOOR PLANS & CONFIGURATIONS */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Unit Configurations
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              2 & 3 BHK Apartment Layouts
            </h2>
            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              Explore thoughtfully planned footprints designed for maximum daylighting, privacy, and zero space wastage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* 2 BHK Configuration */}
            <ScrollReveal direction="right" className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6 flex flex-col justify-between hover:border-amber-500/40 transition-colors">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-stone-100">2 BHK Executive Apartment</h3>
                    <p className="text-xs text-amber-400 font-semibold mt-1">Starting ₹55 Lacs – ₹57 Lacs</p>
                  </div>
                  <Badge variant="accent">Ready to Move</Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">Super Builtup Area:</span>
                    <span className="text-stone-100 font-bold text-sm block mt-0.5">1,150 – 1,155 SQFT</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">Carpet Footprint:</span>
                    <span className="text-stone-100 font-bold text-sm block mt-0.5">950 SQFT</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">Facing:</span>
                    <span className="text-stone-100 font-bold text-sm block mt-0.5">West Facing</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">Floor Position:</span>
                    <span className="text-stone-100 font-bold text-sm block mt-0.5">2nd Floor Units</span>
                  </div>
                </div>

                <p className="text-stone-400 text-xs leading-relaxed">
                  Featuring 2 spacious bedrooms, living & dining hall, kitchen with wash balcony, 2 bathrooms, and West-facing entry.
                </p>
              </div>

              <a
                href="#lead-gen"
                className="w-full py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors text-center block"
              >
                Inquire for 2 BHK Flat Availability
              </a>
            </ScrollReveal>

            {/* 3 BHK Configuration */}
            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6 flex flex-col justify-between hover:border-amber-500/40 transition-colors">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-stone-100">3 BHK Grand Residence</h3>
                    <p className="text-xs text-amber-400 font-semibold mt-1">Super Builtup: 1,600 SQFT</p>
                  </div>
                  <Badge variant="accent">3 BHK Footprint</Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">Super Builtup Area:</span>
                    <span className="text-stone-100 font-bold text-sm block mt-0.5">1,600 SQFT</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">Carpet Area:</span>
                    <span className="text-stone-100 font-bold text-sm block mt-0.5">1,600 SQFT</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">Ventilation:</span>
                    <span className="text-stone-100 font-bold text-sm block mt-0.5">3-Side Air Flow</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                    <span className="text-stone-400 block">Layout:</span>
                    <span className="text-stone-100 font-bold text-sm block mt-0.5">3 Bed + 3 Bath</span>
                  </div>
                </div>

                <p className="text-stone-400 text-xs leading-relaxed">
                  Expansive 3 BHK homes designed for growing families seeking extra room, dedicated dining hall, master suite with attached bath, and utility balconies.
                </p>
              </div>

              <a
                href="#lead-gen"
                className="w-full py-3 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold text-xs transition-colors text-center block"
              >
                Request 3 BHK Price & Floor Plan
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. AMENITIES & INFRASTRUCTURE */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Building Amenities & Security
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Amenities in Yaadaadri Nestila
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { title: "Passenger Elevator", icon: Building, desc: "High-speed elevator connecting all residential floors." },
              { title: "Dedicated Service Lift", icon: Layers, desc: "Separate heavy-capacity lift for luggage & goods movement." },
              { title: "Generator Power Backup", icon: Zap, desc: "Reliable power backup for WFH, elevators & common lights." },
              { title: "Borewell Water Supply", icon: Droplets, desc: "Continuous round-the-clock water supply for all units." },
              { title: "Sewage Treatment Plant (STP)", icon: Droplets, desc: "On-site eco-friendly wastewater treatment plant." },
              { title: "Rain Water Harvesting", icon: TreePine, desc: "Sustainable rainwater recharge pits as per mandate." },
              { title: "24/7 CCTV Security", icon: Video, desc: "Comprehensive CCTV coverage at all critical security points." },
              { title: "Fire Safety Systems", icon: Flame, desc: "Equipped with fire extinguishers & safety hydrants." },
              { title: "Ample Bike & Car Parking", icon: Bike, desc: "Covered and protected parking slots for resident vehicles." },
              { title: "Maintenance Staff", icon: Wrench, desc: "Dedicated on-site staff keeping society clean & maintained." },
              { title: "1 Standalone Tower", icon: Building, desc: "Boutique low-density community ensuring privacy." },
              { title: "Gated Security Entry", icon: ShieldCheck, desc: "Restricted entry gate with round-the-clock guards." },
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

      {/* 5. LOCATION & CONNECTIVITY */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                Bahadurpally Corridor
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Bahadurpally, Hyderabad 500043
              </h2>
              <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
                Strategic location in <strong>Bahadurpally</strong>, close to Tech Mahindra SEZ, Malla Reddy University & Medical College, and Outer Ring Road Exit 5 (Gandimaisamma / Dundigal).
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { name: "Tech Mahindra SEZ Bahadurpally", dist: "5 mins" },
                  { name: "Malla Reddy University & Medical Campus", dist: "8 mins" },
                  { name: "Gandimaisamma Junction", dist: "7 mins" },
                  { name: "Outer Ring Road Exit 5", dist: "10 mins" },
                  { name: "Kompally Commercial Hub & D-Mart", dist: "15 mins" },
                ].map((loc, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                    <span className="text-stone-200 text-xs font-semibold">{loc.name}</span>
                    <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">{loc.dist}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <Badge variant="accent">Key Society Advantages</Badge>
              <h3 className="font-serif text-2xl font-bold text-stone-100">Why Live in Yaadaadri Nestila?</h3>
              <p className="text-stone-300 text-sm leading-relaxed font-light">
                Yaadaadri Nestila offers peace of mind with 100% completed infrastructure including reliable generator power backup, lifts, borewell water, rainwater harvesting, and round-the-clock CCTV security.
              </p>

              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>2 BHK Ready to Move units (₹55L – ₹57L)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Low maintenance standalone tower (1 Block)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Safe parking for two-wheelers and cars</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. LEAD GEN & ENQUIRY FORM */}
      <section id="lead-gen" className="py-24 bg-stone-950 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="accent">Book Your Unit</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Inquire for Yaadaadri Nestila
            </h2>
            <p className="text-amber-400 font-serif text-lg font-semibold">
              2 BHK (₹55L – ₹57L) & 3 BHK (1,600 sq.ft) • Ready to Move in Bahadurpally
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl">
            <EnquiryForm defaultProject="Yaadaadri Nestila" />
          </div>
        </div>
      </section>
    </>
  );
}
