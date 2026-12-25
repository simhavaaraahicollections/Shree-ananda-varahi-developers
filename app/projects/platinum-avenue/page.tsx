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
  Droplets,
  Car,
  Compass,
  Check,
  Shield,
  Layers,
  Sparkles,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Platinum Avenue I II III IV — 2 BHK Apartments in Patancheru | Platinum Projects",
  description:
    "Explore Platinum Avenue I II III IV by Platinum Projects And Estates in Patancheru, West Hyderabad. Ready to Move 2 BHK apartments (725 - 1000 sq.ft) across 4 buildings (60 units) starting from ₹40.32 Lacs (₹5.56k/sq.ft). 2km to ORR Exit 3.",
  image: "/images/platinum-avenue-elevation.png",
  path: "/projects/platinum-avenue",
});

export default function PlatinumAvenuePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Project Overview", url: "/services" },
    { name: "Platinum Avenue", url: "/projects/platinum-avenue" },
  ]);

  const builderHousingUrl =
    "https://housing.com/buy-projects-by-platinum-projects-and-estates-bid-40624117-Aa0m2in0ri2qixx167p0vhkvxe";

  return (
    <>
      <JsonLd data={[breadcrumbSchema]} />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-stone-950 pt-16 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/platinum-avenue-elevation.png"
            alt="Platinum Avenue Buildings Elevation Patancheru"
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
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                ✓ Ready to Move • 4 Buildings Community
              </span>
              <a
                href={builderHousingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider hover:bg-amber-500/20 transition-colors flex items-center gap-1.5"
              >
                <span>By Platinum Projects And Estates</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-100 tracking-tight leading-[1.1] max-w-5xl mx-auto">
              Platinum Avenue I II III IV
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="text-2xl sm:text-3xl font-serif text-amber-400 font-semibold max-w-3xl mx-auto">
              2 BHK Residential Apartments in Patancheru
            </p>
            <p className="text-sm sm:text-base text-stone-300 font-light mt-2">
              Patancheru, West Hyderabad, Sangareddy, Hyderabad
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 backdrop-blur-md text-left">
                <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">2 BHK Price Range</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">₹40.32 L – ₹55.61 L*</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Average Price</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-400 block mt-0.5">₹5.56k / sq.ft.*</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Apartment Sizes</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">725 – 1,000 SFT</span>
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
              { label: "Project Size", val: "4 Buildings (60 Units)" },
              { label: "Site Area", val: "0.14 Acres" },
              { label: "Location", val: "Patancheru, Hyd" },
              { label: "ORR Access", val: "2 Km to Exit 3" },
              { label: "Status", val: "Ready to Move" },
              { label: "EMI Starting", val: "₹21.35 K / month" },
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
                  4-Building Gated Enclave
                </Badge>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase">
                  60 Exclusive Units
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                About Platinum Avenue
              </h2>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Developed by <strong>Platinum Projects And Estates</strong>, <strong>Platinum Avenue I II III IV</strong> is a premier 4-building residential gated project spanning <strong>0.14 Acres</strong> in <strong>Patancheru, West Hyderabad</strong>.
              </p>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Offering 60 thoughtfully planned <strong>2 BHK apartments ranging from 725 to 1,000 sq.ft</strong>. Designed with 100% Vastu compliance, 24x7 water supply, solar power system, gymnasium, indoor games, passenger lifts, CCTV security, and covered car parking.
              </p>

              {/* Developer Info Box */}
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Developer:</span>
                  <a
                    href={builderHousingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Platinum Projects And Estates</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Location:</span>
                  <span className="text-stone-100 font-semibold">Patancheru, Sangareddy, Hyderabad</span>
                </div>
                <div className="flex items-between justify-between text-sm">
                  <span className="text-stone-400">Project Structure:</span>
                  <span className="text-stone-100 font-medium">4 Buildings — 60 Units (0.14 Acres)</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Gallery Image Grid */}
            <ScrollReveal direction="left" className="space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950 group">
                <Image
                  src="/images/platinum-avenue-elevation.png"
                  alt="Platinum Avenue 4-Block Buildings Elevation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 group">
                  <Image
                    src="/images/platinum-avenue-interior.png"
                    alt="Platinum Avenue Living Room Interior"
                    fill
                    sizes="(max-width: 1024px) 33vw, 15vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 group">
                  <Image
                    src="/images/platinum-avenue-kitchen.png"
                    alt="Platinum Avenue Kitchen"
                    fill
                    sizes="(max-width: 1024px) 33vw, 15vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 group">
                  <Image
                    src="/images/platinum-avenue-floorplan.png"
                    alt="Platinum Avenue 2D Floor Plan"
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
              Floor Plan & Layout Specifications
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              2 BHK Architectural Unit Floor Plan
            </h2>
            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              100% Vastu Compliant 2 BHK design with expansive hall-dining, master suite, children&apos;s bedroom, kitchen, and dedicated wash area.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* 2D Architectural Plan Render */}
            <ScrollReveal direction="right" className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-stone-100">Unit 1 Floor Blueprint</h3>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">725 – 1,000 SFT • ₹40.32 Lacs onwards</p>
                </div>
                <Badge variant="accent">2 BHK Layout</Badge>
              </div>

              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-stone-800 bg-stone-950 p-2">
                <Image
                  src="/images/platinum-avenue-floorplan.png"
                  alt="Platinum Avenue 2D Unit Layout Blueprint"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>

              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-300 space-y-1">
                <span className="text-amber-400 font-bold block">Available Configurations:</span>
                <p>725 SFT | 750 SFT | 850 SFT | 880 SFT | 950 SFT | 1,000 SFT</p>
              </div>
            </ScrollReveal>

            {/* Room Dimensions Table */}
            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <h3 className="font-serif text-2xl font-bold text-stone-100 border-b border-stone-800 pb-3">
                Detailed Room Dimensions
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Living Hall & Dining:</span>
                  <span className="text-amber-400 font-bold text-sm block mt-0.5">15&apos; 6&quot; x 9&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Kitchen:</span>
                  <span className="text-amber-400 font-bold text-sm block mt-0.5">6&apos; 0&quot; x 9&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Dedicated Wash Deck:</span>
                  <span className="text-stone-100 font-bold text-sm block mt-0.5">7&apos; 7½&quot; x 4&apos; 7½&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Master Bedroom:</span>
                  <span className="text-amber-400 font-bold text-sm block mt-0.5">11&apos; 0&quot; x 9&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Attached Toilet:</span>
                  <span className="text-stone-100 font-bold text-sm block mt-0.5">6&apos; 0&quot; x 4&apos; 0&quot;</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block">Children&apos;s Bedroom:</span>
                  <span className="text-amber-400 font-bold text-sm block mt-0.5">10&apos; 6&quot; x 9&apos; 0&quot;</span>
                </div>
                <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 sm:col-span-2">
                  <span className="text-stone-400 block">Common Bathroom:</span>
                  <span className="text-stone-100 font-bold text-sm block mt-0.5">6&apos; 0&quot; x 4&apos; 6&quot;</span>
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
              Top Amenities
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Platinum Avenue Amenities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { title: "100% Vastu Compliant", icon: Compass, desc: "Designed strictly per Vastu principles." },
              { title: "24X7 Water Supply", icon: Droplets, desc: "Uninterrupted 24/7 water availability for all 4 blocks." },
              { title: "Solar Power System", icon: Sun, desc: "Eco-friendly solar powered lighting for common areas." },
              { title: "Gymnasium", icon: Dumbbell, desc: "Equipped fitness gym for everyday resident workouts." },
              { title: "Indoor Games", icon: Sparkles, desc: "Indoor recreation lounge & game area." },
              { title: "24/7 CCTV Surveillance", icon: Shield, desc: "Continuous security camera monitoring." },
              { title: "Passenger Lifts", icon: Building, desc: "Elevators servicing all residential floors." },
              { title: "Generator Power Backup", icon: Zap, desc: "Reliable power backup for lifts & lighting." },
              { title: "Closed Car Parking", icon: Car, desc: "Dedicated covered parking slots." },
              { title: "4 Standalone Blocks", icon: Layers, desc: "Spacious community design across 4 blocks." },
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
              Platinum Avenue Specifications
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
                  <span className="text-stone-100 font-semibold">Vitrified Tiles</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Kitchen</span>
                  <span className="text-stone-100 font-semibold">Ceramic Tiles</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Toilets</span>
                  <span className="text-stone-100 font-semibold">Anti-Skid Tiles</span>
                </div>
              </div>
            </div>

            {/* Fittings */}
            <div className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400 border-b border-stone-800 pb-3">
                Fittings & Plumbing
              </h3>
              <div className="space-y-4 text-xs">
                <div className="space-y-1 border-b border-stone-800 pb-2">
                  <span className="text-stone-400 block">Sanitaryware</span>
                  <span className="text-stone-100 font-semibold block">Branded CP Fittings & Sanitary Ware</span>
                </div>
                <div className="space-y-1">
                  <span className="text-stone-400 block">EWC Cistern</span>
                  <span className="text-stone-100 font-semibold block">Branded EWC with Porcelain Cistern</span>
                </div>
              </div>
            </div>

            {/* Wall & Paints */}
            <div className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400 border-b border-stone-800 pb-3">
                Wall & Ceiling
              </h3>
              <div className="space-y-4 text-xs">
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Interior Paint</span>
                  <span className="text-stone-100 font-semibold">Enamel Paint Finish</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Exterior Paint</span>
                  <span className="text-stone-100 font-semibold">Enamel Weatherproof Paint</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Kitchen Walls</span>
                  <span className="text-stone-100 font-semibold">Glazed Designer Tiles</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Toilet Walls</span>
                  <span className="text-stone-100 font-semibold">Glazed Designer Tiles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LOCATION & CONNECTIVITY */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                Patancheru Connectivity
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Patancheru, West Hyderabad
              </h2>
              <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
                Strategic location in Patancheru, Sangareddy, placing your home just <strong>2 km from Outer Ring Road (ORR) Exit 3</strong> and Mumbai Highway (NH 65).
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <School className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Academic Heights Public School (AHPS)</span>
                      <span className="text-xs text-stone-400">Top CBSE School in Beeramguda</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">3 mins</span>
                </div>

                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <School className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Krishnaveni Talent School</span>
                      <span className="text-xs text-stone-400">Reputed School Nearby</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">Near</span>
                </div>

                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bus className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Rameshwaram Banda Bus Stop</span>
                      <span className="text-xs text-stone-400">Bus Transit Station</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">4 mins</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Distance Callout Box */}
            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-950 border border-stone-800 space-y-6">
              <Badge variant="accent">Location Highlights</Badge>
              <h3 className="font-serif text-2xl font-bold text-stone-100">Patancheru Corridor Advantages</h3>
              <p className="text-stone-300 text-sm leading-relaxed font-light">
                Platinum Avenue is positioned close to ORR Exit 3, major shopping centers, colleges, hospitals, and the Mumbai Highway corridor.
              </p>

              <div className="p-5 rounded-2xl bg-stone-900 border border-stone-800 space-y-3 text-xs text-stone-300">
                <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                  <span>ORR Exit 3</span>
                  <span className="text-amber-400 font-bold">2 Km (5 Mins)</span>
                </div>
                <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                  <span>Mumbai Highway NH 65</span>
                  <span className="text-amber-400 font-bold">5 Mins</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Patancheru Industrial Belt & Hubs</span>
                  <span className="text-amber-400 font-bold">10 Mins</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 7. LEAD GEN & ENQUIRY FORM */}
      <section id="lead-gen" className="py-24 bg-stone-950 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="accent">Inquire for Platinum Avenue</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Book Your 2 BHK Apartment
            </h2>
            <p className="text-amber-400 font-serif text-lg font-semibold">
              Starting from ₹40.32 Lacs (725 – 1000 SFT) • Ready to Move in Patancheru
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl">
            <EnquiryForm defaultProject="Platinum Avenue" />
          </div>
        </div>
      </section>
    </>
  );
}
