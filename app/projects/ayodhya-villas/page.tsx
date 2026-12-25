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
  Building,
  ShieldCheck,
  Zap,
  ArrowRight,
  Download,
  ExternalLink,
  School,
  Hospital,
  Compass,
  Tv,
  TreePine,
  Waves,
  Sun,
  Dumbbell,
  Coffee,
  PartyPopper,
  Flame,
  Home,
  Check,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Ayodhya Villas — 3 BHK Luxury Villas with Theatre Room in Kollur, Patancheru | Raja Developers",
  description:
    "Explore Ayodhya Villas by Raja Developers And Builders in Patighanpur, Kollur, West Hyderabad. Ready to Move 3 BHK Luxury Villas with Theatre Room (3520 - 3558 sq.ft) priced from ₹3.31 Cr to ₹3.34 Cr (₹9.4k/sq.ft). Near ORR Exits 2 & 3.",
  image: "/images/ayodhya-villas-elevation.png",
  path: "/projects/ayodhya-villas",
});

export default function AyodhyaVillasPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Project Overview", url: "/services" },
    { name: "Ayodhya Villas", url: "/projects/ayodhya-villas" },
  ]);

  const builderHousingUrl =
    "https://housing.com/buy-projects-by-raja-developers-and-builders-bid-9601421-Ai5cz7gp3artsfxua596sjsqbj";

  return (
    <>
      <JsonLd data={[breadcrumbSchema]} />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-stone-950 pt-16 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/ayodhya-villas-elevation.png"
            alt="Ayodhya Villas Elevation Patighanpur Kollur"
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
                ✓ Completed Project • Ready to Move
              </span>
              <a
                href={builderHousingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider hover:bg-amber-500/20 transition-colors flex items-center gap-1.5"
              >
                <span>By Raja Developers And Builders</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-100 tracking-tight leading-[1.1] max-w-5xl mx-auto">
              Ayodhya Villas
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="text-2xl sm:text-3xl font-serif text-amber-400 font-semibold max-w-3xl mx-auto">
              3 BHK Luxury Villa With Private Theatre Room
            </p>
            <p className="text-sm sm:text-base text-stone-300 italic font-serif mt-2">
              "Future Shines Brighter Here — Wake up to Luxury, Surrounded By Nature"
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 backdrop-blur-md text-left">
                <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">Villa Price Range</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">₹3.31 Cr – ₹3.34 Cr*</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Average Price</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-400 block mt-0.5">₹9.4k / sq.ft.*</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 backdrop-blur-md text-left">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-bold">Villa Sizes</span>
                <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 block mt-0.5">3,520 – 3,558 sq.ft.</span>
              </div>
            </div>
            <p className="text-[10px] text-amber-400/90 font-medium mt-2">*Terms & Conditions Apply</p>
          </ScrollReveal>

          <ScrollReveal delay={0.25} className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8">
              <a href="#lead-gen">
                <Download className="w-4 h-4 mr-2" />
                Download Villa Brochure & Plans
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
              { label: "Project Size", val: "146 Units" },
              { label: "Location", val: "Patighanpur, Kollur" },
              { label: "Configuration", val: "3 BHK + Theatre Room" },
              { label: "Launch Date", val: "Dec, 2023" },
              { label: "Status", val: "Ready to Move" },
              { label: "ORR Access", val: "Exit 2 & Exit 3" },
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
                  Completed Luxury Villa Landmark
                </Badge>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase">
                  146 Units Gated Community
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Ayodhya Villas Overview
              </h2>
              <p className="text-amber-400 font-serif italic text-xl">
                "A Gateway to Opulence — Crafted For Luxury Inside and Out"
              </p>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Developed by <strong>Raja Developers And Builders</strong>, <strong>Ayodhya Villas</strong> is a premier 146-unit gated luxury villa enclave situated in <strong>Patighanpur, Patancheru, Kollur, West Hyderabad</strong>.
              </p>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Each sprawling 3 BHK villa spans <strong>3,520 to 3,558 sq.ft.</strong> and features a <strong>private Theatre Room</strong>, teak wood doors, premium vitrified tile flooring, expansive sit-out balconies, and scenic natural landscaping.
              </p>

              {/* Developer Info Box */}
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Developer / Builder:</span>
                  <a
                    href={builderHousingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Raja Developers And Builders</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="flex items-center justify-between text-sm border-b border-stone-800 pb-2">
                  <span className="text-stone-400">Property Location:</span>
                  <span className="text-stone-100 font-medium">Patighanpur, Patancheru, Kollur, Hyderabad</span>
                </div>
                <div className="flex items-between justify-between text-sm">
                  <span className="text-stone-400">Possession Status:</span>
                  <span className="text-emerald-400 font-bold">Ready to Move (Completed)</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Main Render Image */}
            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/ayodhya-villas-elevation.png"
                  alt="Ayodhya Villas Villa Elevation Render"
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

      {/* 3. HIGHLIGHTS & KEY ATTRIBUTES */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Project Highlights
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Why Ayodhya Villas Stands Apart
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "3 BHK With Private Theatre Room",
                desc: "Spacious multi-story villa layout featuring an exclusive entertainment / theatre room for family movies and leisure.",
                icon: Tv,
              },
              {
                title: "Prime Location Near ORR Exits 2 & 3",
                desc: "Strategic position in Kollur / Patighanpur with immediate access to Outer Ring Road Exits 2 & 3, Neopolis, and Kolluru.",
                icon: MapPin,
              },
              {
                title: "30 Mins to Hitech City & Financial District",
                desc: "Effortless daily commute to West Hyderabad IT hubs, Financial District Gachibowli, and Kokapet IT corridors.",
                icon: Compass,
              },
              {
                title: "Top Schools Under 10 Mins Drive",
                desc: "Close to Gaudium, Samashti (3 mins / 2.3 km), Candidus, Birla Open Minds, and Delhi Public School (DPS).",
                icon: School,
              },
              {
                title: "Wake Up to Nature & Luxury",
                desc: "Surrounded by quiet green spaces with modern luxury finishes, solar lighting, tree planting, and lush lawns.",
                icon: TreePine,
              },
              {
                title: "Ready to Move Completed Enclave",
                desc: "Fully completed 146-unit gated community with power backup, banquet hall, cafeteria, gym, and 24/7 security.",
                icon: CheckCircle2,
              },
            ].map((item, idx) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.05}>
                  <div className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-4 h-full hover:border-amber-500/40 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-stone-100">{item.title}</h3>
                    <p className="text-stone-400 text-sm leading-relaxed font-light">{item.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FLOOR PLANS & BLUEPRINTS */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Architectural Blueprints
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Ground & Upper Floor Plans
            </h2>
            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              Expansive 3520 to 3558 sq.ft. layout with West Road access, grand entrance hall, dining room, pooja room, kitchen, store, sit-outs, and private theatre room.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Ground Floor Plan */}
            <ScrollReveal direction="right" className="p-6 rounded-3xl bg-stone-950 border border-stone-800 space-y-6 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-bold text-stone-100">Ground Floor Plan</h3>
                  <Badge variant="accent">3,520 – 3,558 SFT</Badge>
                </div>
                <p className="text-xs text-amber-400 font-semibold">
                  Car Parking (15&apos;1½&quot;x14&apos;7½&quot;) • Hall (19&apos;3&quot;x13&apos;7½&quot;) • Dining (15&apos;1½&quot;x11&apos;10½&quot;)
                </p>
              </div>

              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 p-2">
                <Image
                  src="/images/ayodhya-villas-ground-floor.png"
                  alt="Ayodhya Villas Ground Floor Architectural Plan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs text-stone-300 pt-2">
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Parking: 15&apos;1½&quot; x 14&apos;7½&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Grand Hall: 19&apos;3&quot; x 13&apos;7½&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Kitchen: 15&apos;0&quot; x 11&apos;10½&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Pooja Room: 4&apos; x 5&apos;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Master Bedroom: 18&apos;0&quot; x 12&apos;9&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Dress & Toilet: 8&apos;6&quot; x 6&apos;0&quot;</div>
              </div>
            </ScrollReveal>

            {/* First Floor Plan */}
            <ScrollReveal direction="left" className="p-6 rounded-3xl bg-stone-950 border border-stone-800 space-y-6 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-bold text-stone-100">First Floor & Theatre Plan</h3>
                  <Badge variant="accent">Upper Level</Badge>
                </div>
                <p className="text-xs text-amber-400 font-semibold">
                  Upper Hall (19&apos;3&quot;x21&apos;1½&quot;) • Bedroom 2 & 3 • Dual Sit-Outs & Store
                </p>
              </div>

              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 p-2">
                <Image
                  src="/images/ayodhya-villas-first-floor.png"
                  alt="Ayodhya Villas First Floor Architectural Plan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs text-stone-300 pt-2">
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Upper Lounge/Hall: 19&apos;3&quot; x 21&apos;1½&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Bedroom 2: 12&apos;7½&quot; x 11&apos;10½&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Bedroom 3: 18&apos;0&quot; x 12&apos;9&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Store Room: 6&apos;0&quot; x 8&apos;0&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Front Sit Out: 15&apos;6&quot; x 8&apos;0&quot;</div>
                <div className="p-2.5 rounded-lg bg-stone-900 border border-stone-800">Rear Sit Out: 8&apos;9&quot; x 8&apos;0&quot;</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. TOP AMENITIES SECTION */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Top Amenities
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Ayodhya Villas Lifestyle Amenities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { title: "Children's Play Area", icon: PartyPopper, desc: "Dedicated outdoor play grounds for kids." },
              { title: "Yoga / Meditation Area", icon: Sun, desc: "Tranquil outdoor deck for yoga & mindfulness." },
              { title: "Jogging Track", icon: TreePine, desc: "Paved green jogging tracks around villa avenues." },
              { title: "Multipurpose Hall", icon: Building, desc: "Spacious community hall for events and functions." },
              { title: "Solar Lighting", icon: Sun, desc: "Eco-friendly solar powered street and common area lighting." },
              { title: "Swimming Pool", icon: Waves, desc: "Temperature-controlled swimming pool and splash pad." },
              { title: "Indoor Games", icon: Sparkles, desc: "Billiards, table tennis, and indoor recreational lounge." },
              { title: "Banquet Hall", icon: PartyPopper, desc: "Grand banquet hall for private family celebrations." },
              { title: "Gymnasium", icon: Dumbbell, desc: "Fully equipped AC gym with modern equipment." },
              { title: "Cafeteria", icon: Coffee, desc: "In-house community cafe and lounge area." },
              { title: "Power Backup", icon: Zap, desc: "Uninterrupted 24/7 power backup for all villas." },
              { title: "24/7 Gated Security", icon: ShieldCheck, desc: "Secured perimeter, boom barriers & CCTV surveillance." },
            ].map((item, idx) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.03}>
                  <div className="p-5 rounded-2xl bg-stone-900 border border-stone-800 space-y-2.5 hover:border-amber-500/40 transition-colors">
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

      {/* 6. SPECIFICATIONS TABLE */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Material & Technical Specifications
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Ayodhya Villas Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Floor & Counter */}
            <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400 border-b border-stone-800 pb-3">
                Floor & Counter
              </h3>
              <div className="space-y-4 text-xs">
                <div className="flex justify-between border-b border-stone-900 pb-2">
                  <span className="text-stone-400">Living / Dining</span>
                  <span className="text-stone-100 font-semibold">Vitrified Tiles</span>
                </div>
                <div className="flex justify-between border-b border-stone-900 pb-2">
                  <span className="text-stone-400">Master Bedroom</span>
                  <span className="text-stone-100 font-semibold">Vitrified Tiles</span>
                </div>
                <div className="flex justify-between border-b border-stone-900 pb-2">
                  <span className="text-stone-400">Other Bedrooms</span>
                  <span className="text-stone-100 font-semibold">Vitrified Tiles</span>
                </div>
                <div className="flex justify-between border-b border-stone-900 pb-2">
                  <span className="text-stone-400">Kitchen</span>
                  <span className="text-stone-100 font-semibold">Vitrified Tiles</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Toilets</span>
                  <span className="text-stone-100 font-semibold">Anti Skid Ceramic Tiles</span>
                </div>
              </div>
            </div>

            {/* Fittings & Doors */}
            <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400 border-b border-stone-800 pb-3">
                Fittings & Doors
              </h3>
              <div className="space-y-4 text-xs">
                <div className="space-y-1 border-b border-stone-900 pb-2">
                  <span className="text-stone-400 block">Toilets</span>
                  <span className="text-stone-100 font-semibold block">Cera / Equivalent Sanitary Fittings, Wash Basin, GI / CPVC / PPR Pipes</span>
                </div>
                <div className="space-y-1 border-b border-stone-900 pb-2">
                  <span className="text-stone-400 block">Kitchen</span>
                  <span className="text-stone-100 font-semibold block">Granite Platform with Stainless Steel Sink</span>
                </div>
                <div className="space-y-1">
                  <span className="text-stone-400 block">Doors</span>
                  <span className="text-amber-400 font-bold block">Teak Wood Doors Throughout</span>
                </div>
              </div>
            </div>

            {/* Walls & Paints */}
            <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 space-y-6">
              <h3 className="font-serif text-xl font-bold text-amber-400 border-b border-stone-800 pb-3">
                Wall & Ceiling
              </h3>
              <div className="space-y-4 text-xs">
                <div className="flex justify-between border-b border-stone-900 pb-2">
                  <span className="text-stone-400">Interior</span>
                  <span className="text-stone-100 font-semibold">Asian Paints Premium Finish</span>
                </div>
                <div className="flex justify-between border-b border-stone-900 pb-2">
                  <span className="text-stone-400">Exterior</span>
                  <span className="text-stone-100 font-semibold">Standard Weatherproof Paints</span>
                </div>
                <div className="flex justify-between border-b border-stone-900 pb-2">
                  <span className="text-stone-400">Kitchen Walls</span>
                  <span className="text-stone-100 font-semibold">Ceramic Tiles Dado</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Toilet Walls</span>
                  <span className="text-stone-100 font-semibold">Ceramic Wall Tiles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LOCATION & AROUND THIS PROJECT */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                Around This Project
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Patighanpur, Kollur, West Hyderabad
              </h2>
              <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
                Ayodhya Villas is situated in the high-growth Kollur / Patighanpur corridor, offering rapid connectivity via Outer Ring Road Exit Nos 2 & 3 to Neopolis Kokapet, Gachibowli, and Hitech City.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <School className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Samashti International School</span>
                      <span className="text-xs text-stone-400">3 mins drive (2.3 km away)</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">3 mins</span>
                </div>

                <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Hospital className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Dr Sujitha Reddy Children's & New Born Hospital</span>
                      <span className="text-xs text-stone-400">Best Pediatrician & Specialist Hospital in Hyderabad</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">Nearby</span>
                </div>

                <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <School className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-semibold text-stone-100 text-sm block">Top International Schools</span>
                      <span className="text-xs text-stone-400">Gaudium, Candidus, Birla Open Minds & DPS</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">Under 10 mins</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <Badge variant="accent">Developer Listing Profile</Badge>
              <h3 className="font-serif text-2xl font-bold text-stone-100">Raja Developers And Builders</h3>
              <p className="text-stone-300 text-sm leading-relaxed font-light">
                Ayodhya Villas is created by Raja Developers And Builders, featuring 146 completed luxury villas with RERA exempt / verified developer credentials.
              </p>

              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">Key Distance Metrics</span>
                <ul className="space-y-2 text-xs text-stone-300">
                  <li className="flex items-center justify-between border-b border-stone-900 pb-1.5">
                    <span>ORR Exit Nos 2 & 3</span>
                    <span className="text-amber-400 font-bold">5 Mins</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-stone-900 pb-1.5">
                    <span>Kolluru & Neopolis Kokapet</span>
                    <span className="text-amber-400 font-bold">10 Mins</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-stone-900 pb-1.5">
                    <span>Hitech City</span>
                    <span className="text-amber-400 font-bold">30 Mins Drive</span>
                  </li>
                </ul>
              </div>

              <a
                href={builderHousingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:underline pt-1"
              >
                <span>View Raja Developers Housing.com Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 8. LEAD GEN & ENQUIRY FORM */}
      <section id="lead-gen" className="py-24 bg-stone-950 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="accent">Inquire for Ayodhya Villas</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Schedule Villa Tour & Pricing Details
            </h2>
            <p className="text-amber-400 font-serif text-lg font-semibold">
              3 BHK Luxury Villa (3520 – 3558 sq.ft) • ₹3.31 Cr to ₹3.34 Cr • Ready to Move
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl">
            <EnquiryForm defaultProject="Ayodhya Villas" />
          </div>
        </div>
      </section>
    </>
  );
}
