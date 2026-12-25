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
  Sparkles,
  Phone,
  ShieldCheck,
  Building,
  Car,
  Droplets,
  Zap,
  Shield,
  ArrowRight,
  Download,
  ExternalLink,
  Flame,
  LayoutGrid,
  Maximize2,
  TreePine,
  Lightbulb,
  Trash2,
  Footprints,
  FileText,
  School,
  Bus,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Vinayakas Serene Meadows — 2 & 3 BHK Luxury Apartments in Narsingi | TS-RERA Approved",
  description:
    "Explore Vinayakas Serene Meadows in Narsingi, West Hyderabad. TS-RERA Approved (P02400008573). 30 exclusive 2 & 3 BHK luxury units across 0.41 Acres, priced from ₹82.8 Lakhs (₹6,900/sq.ft). Possession Jul 2027.",
  image: "/images/vinayakas-serene-meadows-elevation.jpg",
  path: "/projects/vinayakas-serene-meadows",
});

export default function VinayakasSereneMeadowsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Project Overview", url: "/services" },
    { name: "Vinayakas Serene Meadows", url: "/projects/vinayakas-serene-meadows" },
  ]);

  const reraUrl =
    "https://rerait.telangana.gov.in/PrintPreview/PrintPreview?q=kOu%252fKIr2Y7LITdeRKJtxiaI%252fAOnPZ7vIppa1utk2wk4ENOIet4Y5sZaQVJpcKe9wJXykiTHy2i4ldC8bluaEWuUjjBAYT8wRdgtOpQ0haB4DVlBkgmNJdPeaz8WFEhk%252foT03hcS0Vp6YXFUQS7uVNxiDSflwZGtwlddMH%252btDzXjvI5MG4toEHQ%253d%253d";

  return (
    <>
      <JsonLd data={[breadcrumbSchema]} />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-stone-950 pt-16 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/vinayakas-serene-meadows-elevation.jpg"
            alt="Vinayakas Serene Meadows Narsingi"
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
                Shree Ananda Varahi & Vinayakas
              </Badge>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                TS-RERA Reg No: P02400008573
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-100 tracking-tight leading-[1.1] max-w-5xl mx-auto">
              Vinayakas Serene Meadows
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="text-2xl sm:text-3xl font-serif text-amber-400 font-semibold">
              2 & 3 BHK Luxury Apartments in Narsingi, West Hyderabad
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 backdrop-blur-md text-left">
                <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">2 BHK Starting</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">₹82.8 Lakhs*</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">3 BHK Pricing</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-400 block mt-0.5">₹1.1 Cr – ₹1.21 Cr</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Average Rate</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">₹6,900 / sq.ft.</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.25} className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8">
              <a href="#lead-gen">
                <Download className="w-4 h-4 mr-2" />
                Download Brochure & Plans
              </a>
            </Button>

            <a
              href={reraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-amber-500/30 text-sm font-semibold transition-all hover:border-amber-400"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Verify TS-RERA Certificate</span>
              <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
            </a>
          </ScrollReveal>

          {/* Quick Metrics Bar */}
          <ScrollReveal delay={0.3} className="pt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto border-t border-stone-800/80">
            {[
              { label: "Total Units", val: "30 Units (1 Block)" },
              { label: "Site Area", val: "0.41 Acres" },
              { label: "Unit Sizes", val: "1200 – 1750 SFT" },
              { label: "Launch Date", val: "Jul 2024" },
              { label: "Possession Date", val: "Jul 2027" },
              { label: "Avg. Price", val: "₹6,900 / SFT*" },
            ].map((m, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-stone-900/80 border border-stone-800/80 text-center space-y-1">
                <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-medium">{m.label}</span>
                <span className="font-serif text-sm sm:text-base font-bold text-amber-400 block">{m.val}</span>
              </div>
            ))}
            <div className="col-span-full text-center">
              <span className="text-[10px] text-amber-400/90 font-medium block pt-1">*Terms & Conditions Apply</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. PROJECT OVERVIEW & RERA SPECIFICATIONS */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                Project Overview & Parameters
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Vinayakas Serene Meadows Overview
              </h2>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Positioned in prime <strong>Narsingi, West Hyderabad</strong>, <strong>Vinayakas Serene Meadows</strong> is an exclusive low-density residential community spanning <strong>0.41 Acres</strong> with just <strong>30 luxury units</strong> in a single standalone tower.
              </p>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Designed for families looking for peaceful community living with expansive room footprints from <strong>1,200 to 1,750 sq.ft</strong>, dedicated Pooja rooms, 4&apos; balconies, and branded specifications.
              </p>

              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Telangana RERA ID:</span>
                  <a
                    href={reraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 font-bold hover:underline flex items-center gap-1"
                  >
                    <span>P02400008573</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="flex items-between justify-between text-sm">
                  <span className="text-stone-400">Project Size:</span>
                  <span className="text-stone-100 font-semibold">1 Building — 30 Units (0.41 Acres)</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/vinayakas-serene-meadows-elevation.jpg"
                  alt="Vinayakas Serene Meadows Building Elevation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. FLOOR & COUNTER SPECIFICATIONS */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Quality Construction Specifications
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Floor & Material Specifications
            </h2>
            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              Every home at Vinayakas Serene Meadows is built using high-grade materials and premium fittings for long-term durability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                category: "Flooring",
                title: "Vitrified Tiles",
                desc: "High-grade Vitrified Tiles across Living, Dining, Master Bedroom, Other Bedrooms, Kitchen & Toilets.",
              },
              {
                category: "Kitchen Counter",
                title: "Black Granite Platform",
                desc: "Black Granite platform with C.P. fittings and Glazed Designer Tiles wall dadoing.",
              },
              {
                category: "Toilets & Plumbing",
                title: "Branded CP Fittings",
                desc: "Branded CP fittings, wash basins, and Glazed Designer Tiles in all bathrooms.",
              },
              {
                category: "Doors & Walls",
                title: "Flush Doors & Distemper",
                desc: "Quality Flush Doors with premium handles. Interior and exterior finished with paint distemper.",
              },
            ].map((spec, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05}>
                <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-3 h-full hover:border-amber-500/40 transition-all">
                  <span className="text-[10px] text-amber-400 uppercase tracking-widest font-bold block">{spec.category}</span>
                  <h3 className="font-serif text-lg font-bold text-stone-100">{spec.title}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed font-light">{spec.desc}</p>
                </div>
              </ScrollReveal>
            ))}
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
              Vinayakas Serene Meadows Amenities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { title: "Closed Car Parking", icon: Car, desc: "Dedicated covered parking bays for all residents." },
              { title: "24X7 Water Supply", icon: Droplets, desc: "Uninterrupted round-the-clock water availability." },
              { title: "Street Lighting", icon: Lightbulb, desc: "Well-lit internal driveways and perimeter lighting." },
              { title: "Solid Waste Management", icon: Trash2, desc: "Ecological solid waste collection and disposal." },
              { title: "Storm Water Drains", icon: Droplets, desc: "Integrated storm water management infrastructure." },
              { title: "Landscaping & Tree Planting", icon: TreePine, desc: "Lush green perimeter landscaping & courtyard lawns." },
              { title: "Internal Roads & Footpaths", icon: Footprints, desc: "Paved internal driveways & pedestrian pathways." },
              { title: "Rain Water Harvesting", icon: Droplets, desc: "Water conservation & recharge pits." },
              { title: "Energy Management", icon: Zap, desc: "Efficient electrical infrastructure & sub-metering." },
              { title: "Electrical Meter Room", icon: Zap, desc: "Dedicated electrical meter control room." },
              { title: "Fire Fighting System", icon: Flame, desc: "State-of-the-art fire extinguishers and safety hydrants." },
              { title: "24/7 Security", icon: Shield, desc: "Secure gated entry & CCTV monitoring." },
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.03}>
                  <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2.5 hover:border-amber-500/40 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <IconComponent className="w-5 h-5" />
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

      {/* 5. FLOOR PLANS & UNIT SIZES SECTION */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Unit Configurations
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              2 & 3 BHK Unit Floor Plans
            </h2>
            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              Choose from 2 BHK (1,200 sq.ft) and 3 BHK (1,600 sq.ft, 1,670 sq.ft, 1,730 sq.ft, and 1,750 sq.ft) layouts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* 2 BHK Plan */}
            <ScrollReveal direction="right" className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-stone-100">2 BHK Apartment</h3>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">1,200 sq.ft • Starting at ₹82.8 Lakhs</p>
                </div>
                <Badge variant="accent">Unit 2 Layout</Badge>
              </div>

              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-stone-800 bg-stone-950 p-2">
                <Image
                  src="/images/vinayakas-serene-meadows-2bhk.jpg"
                  alt="Vinayakas Serene Meadows 2 BHK Floor Plan 1200 SFT"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-stone-300">
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">Drawing/Living: 12&apos;6&quot;x15&apos;6&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">Dining: 10&apos;x16&apos;3&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">Pooja Room: 7&apos;x4&apos;</div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">Master Bed: 12&apos;x11&apos;6&quot;</div>
              </div>
            </ScrollReveal>

            {/* 3 BHK Plan */}
            <ScrollReveal direction="left" className="p-6 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-stone-100">3 BHK Apartment</h3>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">1,600 – 1,750 sq.ft • ₹1.1 Cr – ₹1.21 Cr</p>
                </div>
                <Badge variant="accent">Unit 5 Layout</Badge>
              </div>

              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-stone-800 bg-stone-950 p-2">
                <Image
                  src="/images/vinayakas-serene-meadows-3bhk.jpg"
                  alt="Vinayakas Serene Meadows 3 BHK Floor Plan 1600-1750 SFT"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-stone-300">
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">Sizes: 1600, 1670, 1730 & 1750 SFT</div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">Master Bed + Dress + Toilet</div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">Children Bed 14&apos;x11&apos;</div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">Guest Bed 13&apos;x11&apos;</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. LOCATION & AROUND THIS PROJECT */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                Location Connectivity
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Narsingi, West Hyderabad
              </h2>
              <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
                Strategic location in Narsingi, placing your family right next to reputable educational institutions, transit hubs, and IT business corridors.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <School className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Gowtham Model School Narsingi</span>
                      <span className="text-xs text-stone-400">Reputed School Nearby</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">2 min away</span>
                </div>

                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bus className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Golden Farm / Police Academy Bus Stop</span>
                      <span className="text-xs text-stone-400">Bus Transit Station</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">10 mins (8.9 km)</span>
                </div>
              </div>
            </ScrollReveal>

            {/* RERA Approval Verification Box */}
            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-950 border border-stone-800 space-y-6">
              <div className="space-y-2">
                <Badge variant="accent">RERA Registration</Badge>
                <h3 className="font-serif text-2xl font-bold text-stone-100">TS-RERA Approved</h3>
                <p className="text-stone-400 text-xs">Registration Number: P02400008573</p>
              </div>

              <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-3">
                <p className="text-stone-300 text-xs leading-relaxed font-light">
                  Vinayakas Serene Meadows is completely compliant with Telangana State Real Estate Regulatory Authority standards.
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

      {/* 7. LEAD GEN & ENQUIRY FORM SECTION */}
      <section id="lead-gen" className="py-24 bg-stone-950 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="accent">Book Your Dream Unit</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Inquire for Vinayakas Serene Meadows
            </h2>
            <p className="text-amber-400 font-serif text-lg font-semibold">
              Starting from ₹82.8 Lakhs (2 BHK) & ₹1.1 Cr (3 BHK) • Average Rate ₹6,900 / sq.ft.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl">
            <EnquiryForm defaultProject="Vinayakas Serene Meadows" />
          </div>
        </div>
      </section>
    </>
  );
}
