import React from "react";
import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema, generateProjectSchema } from "@/lib/json-ld";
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
  Dumbbell,
  Waves,
  Hotel,
  PartyPopper,
  Trees,
  Zap,
  Gamepad2,
  Shield,
  ArrowRight,
  Download,
  ExternalLink,
  Award,
  Users,
  Check,
  Building2,
  Flame,
  LayoutGrid,
  Maximize2,
  CalendarCheck,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "MAA Srinivasam — Luxury 2 & 3 BHK Apartments in Isnapur | Vedamsa",
  description:
    "Explore MAA Srinivasam, a completed luxury residential community in Isnapur on Mumbai Highway, Hyderabad. Featuring 2 & 3 BHK luxury apartments starting from ₹59.99 Lakhs, 15,000 Sq. Ft. clubhouse, 3 Center Parks, and EV charging in every parking space.",
  image: "/images/maa-srinivasam-clubhouse.jpg",
  path: "/projects/maa-srinivasam-isnapur",
});

export default function MaaSrinivasamPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Project Overview", url: "/services" },
    { name: "MAA Srinivasam Isnapur", url: "/projects/maa-srinivasam-isnapur" },
  ]);

  const googleMapsUrl =
    "https://www.google.com/maps/place/Vedamsa+Infrastructure+pvt+ltd/@17.552771,78.195885,10z";

  return (
    <>
      <JsonLd data={[breadcrumbSchema]} />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-stone-950 pt-16 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/maa-srinivasam-clubhouse.jpg"
            alt="MAA Srinivasam Luxury 2 & 3 BHK Apartments Isnapur"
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
                Vedamsa MAA SRINIVASAM
              </Badge>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                ✓ Completed Landmark Project
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-100 tracking-tight leading-[1.1] max-w-5xl mx-auto">
              MAA Srinivasam
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="text-2xl sm:text-3xl font-serif text-amber-400 font-semibold">
              Luxury 2 & 3 BHK Apartments in Isnapur, Mumbai Highway
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="inline-block p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 backdrop-blur-md">
              <span className="text-xs text-amber-400 uppercase tracking-widest block font-bold">Starting Price</span>
              <span className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 block mt-0.5">₹59.99 Lakhs*</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.25} className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button asChild size="lg" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8">
              <a href="#lead-gen">
                <Download className="w-4 h-4 mr-2" />
                Download Brochure & Schedule Visit
              </a>
            </Button>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-amber-500/30 text-sm font-semibold transition-all hover:border-amber-400"
            >
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
            </a>
          </ScrollReveal>

          {/* Quick Metrics Bar */}
          <ScrollReveal delay={0.3} className="pt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto border-t border-stone-800/80">
            {[
              { label: "Configurations", val: "2 & 3 BHK Luxury" },
              { label: "Prime Location", val: "Isnapur, Mumbai Hwy" },
              { label: "Clubhouse", val: "15,000 Sq.Ft. Area" },
              { label: "Starting Price", val: "₹59.99 Lakhs*" },
              { label: "Greenery", val: "3 Center Parks" },
              { label: "EV Ready", val: "Every Parking Space" },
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

      {/* 2. WELCOME TO MAA SRINIVASAM SECTION */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                [WELCOME TO]
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Where Luxury Meets Nature
              </h2>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Welcome to <strong>MAA Srinivasam</strong>, perfectly located in the upcoming <strong>Isnapur Municipality on Mumbai Highway</strong>, offering a harmonious blend of luxury and nature.
              </p>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
                Experience stunning views of <strong>3 Center Parks</strong> and choose from meticulously designed <strong>2 BHK and 3 BHK premium apartments</strong> equipped with <strong>EV charging points in every parking space</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-800">
                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                  <h4 className="font-serif text-base font-bold text-amber-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Premium Interiors
                  </h4>
                  <p className="text-stone-400 text-xs">Thoughtfully designed living areas with high-grade fixtures.</p>
                </div>
                <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                  <h4 className="font-serif text-base font-bold text-amber-400 flex items-center gap-2">
                    <Zap className="w-4 h-4" /> EV Charging Ready
                  </h4>
                  <p className="text-stone-400 text-xs">Dedicated EV charging setup in every parking bay.</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/maa-srinivasam-clubhouse.jpg"
                  alt="Vedamsa MAA Srinivasam Clubhouse & Living"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-stone-950/90 backdrop-blur-md border border-stone-800">
                  <span className="text-amber-400 font-serif font-bold text-base block">15,000 Sq. Ft. Grand Clubhouse</span>
                  <span className="text-stone-300 text-xs font-light block">Temperature-Controlled Indoor Pool, AC Gym & Guest Rooms</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. WORLD-CLASS AMENITIES SECTION */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              [WORLD-CLASS AMENITIES]
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              15,000 Sq. Ft. Premium Clubhouse
            </h2>
            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              Experience world-class amenities in our sprawling clubhouse featuring state-of-the-art facilities designed for your comfort and entertainment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                title: "Indoor Swimming Pool",
                desc: "Temperature controlled pool for year-round swimming.",
                icon: Waves,
              },
              {
                title: "AC Gymnasium",
                desc: "State-of-the-art equipment for complete fitness.",
                icon: Dumbbell,
              },
              {
                title: "7 Guest Rooms",
                desc: "Fully furnished AC rooms for visiting guests & relatives.",
                icon: Hotel,
              },
              {
                title: "2 Banquet Halls",
                desc: "Spacious AC halls for hosting family events & grand celebrations.",
                icon: PartyPopper,
              },
              {
                title: "3 Center Parks",
                desc: "Beautifully landscaped gardens with fresh air & walking tracks.",
                icon: Trees,
              },
              {
                title: "EV Charging",
                desc: "Equipped in every parking space for electric vehicle owners.",
                icon: Zap,
              },
              {
                title: "Indoor Games",
                desc: "Dedicated recreation room for indoor sports & table games.",
                icon: Gamepad2,
              },
              {
                title: "24/7 Security",
                desc: "Complete safety with round-the-clock security & CCTV.",
                icon: Shield,
              },
            ].map((amenity, idx) => {
              const IconComp = amenity.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 0.05}>
                  <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-3.5 h-full hover:border-amber-500/40 transition-all hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-100">{amenity.title}</h3>
                    <p className="text-stone-400 text-xs leading-relaxed font-light">{amenity.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FLOOR PLANS & MASTER LAYOUT PLAN SECTION */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              [FLOOR PLANS]
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Well-Designed Floor Plans
            </h2>
            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              Each apartment at <strong>MAA SRINIVASAM</strong> is crafted to perfection with spacious layouts, premium fittings, and elegant interiors. If you&apos;re planning to buy apartments in Isnapur, MAA SRINIVASAM offers the perfect combination of affordability and opulence.
            </p>
          </div>

          {/* Master Layout Plan Image Card */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <div className="flex items-center gap-2 text-amber-400 text-sm font-bold">
                <LayoutGrid className="w-4 h-4" />
                <span>Master Layout Plan Overview</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">
                Spacious Site & Block Layout
              </h3>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                Featuring 34 meticulously planned flat footprints ranging from 1,221 SFT to 1,515 SFT surrounding 3 central landscaped parks, wider 40&apos; main road access, lift lobbies, and seamless parking access.
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-xs text-stone-400 block">Flats 01 & 05</span>
                  <span className="font-serif text-lg font-bold text-amber-400 block">1515 SFT</span>
                  <span className="text-[10px] text-stone-500">West Facing Corner</span>
                </div>
                <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-xs text-stone-400 block">Flats 02, 03 & 04</span>
                  <span className="font-serif text-lg font-bold text-amber-400 block">1412 SFT</span>
                  <span className="text-[10px] text-stone-500">West Facing</span>
                </div>
                <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-xs text-stone-400 block">Flats 08, 16 & 24</span>
                  <span className="font-serif text-lg font-bold text-amber-400 block">1360 SFT</span>
                  <span className="text-[10px] text-stone-500">East Facing</span>
                </div>
                <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-xs text-stone-400 block">Flats 09, 10, 17, 18</span>
                  <span className="font-serif text-lg font-bold text-amber-400 block">1453 SFT</span>
                  <span className="text-[10px] text-stone-500">North Facing</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950">
              <div className="relative aspect-[4/3] w-full p-2 bg-stone-950">
                <Image
                  src="/images/maa-srinivasam-layout.jpg"
                  alt="MAA Srinivasam Master Layout Plan 01 to 34"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Unit Floor Plans Graphic Card */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-8 border-t border-stone-800">
            <ScrollReveal direction="right" className="relative group rounded-3xl overflow-hidden border border-stone-800 shadow-2xl bg-stone-950 order-2 lg:order-1">
              <div className="relative aspect-[4/3] w-full p-2 bg-stone-950">
                <Image
                  src="/images/maa-srinivasam-floorplans.jpg"
                  alt="MAA Srinivasam 2D Unit Floor Plans 1412 SFT, 1515 SFT, 1360 SFT, 1453 SFT"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" className="space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-2 text-amber-400 text-sm font-bold">
                <Maximize2 className="w-4 h-4" />
                <span>Unit Floor Plans & Specifications</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">
                4 Core Architectural Features
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "Premium Fittings",
                    desc: "High-quality fixtures and elegant interiors throughout every living space.",
                  },
                  {
                    title: "Optimal Space Utilization",
                    desc: "Thoughtful design maximizing every square foot without dead corners.",
                  },
                  {
                    title: "Spacious Layouts",
                    desc: "Generous living areas with 4' wide balconies for excellent ventilation.",
                  },
                  {
                    title: "Modern Amenities",
                    desc: "Contemporary facilities and electrical layouts for modern living.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-1.5">
                    <h4 className="font-serif text-sm font-bold text-amber-400 flex items-center gap-2">
                      <Check className="w-4 h-4 text-amber-400" />
                      {item.title}
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. LOCATION ADVANTAGES SECTION */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right" className="space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                [LOCATION ADVANTAGES]
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Strategic Location in Isnapur
              </h2>
              <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
                Located in <strong>Isnapur</strong>, a rapidly growing suburb of Hyderabad on <strong>Mumbai Highway (NH 65)</strong>, offering unparalleled connectivity and convenience.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Strategic Location on Mumbai Highway (NH 65)",
                  "Easy Access to Outer Ring Road (ORR)",
                  "Proximity to IT and Business Parks",
                  "Reputed Schools & Hospitals Nearby",
                  "Expansive Terraces & Clean Air Environment",
                  "Landscaped Gardens & Jogging Tracks",
                  "24/7 Power Backup & Security Setup",
                  "Premium Fittings & Fixtures in All Flats",
                ].map((adv, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-stone-900 border border-stone-800 text-stone-200 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{adv}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition-colors"
                >
                  <MapPin className="w-4 h-4 fill-stone-950" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>

            {/* Map Preview Box */}
            <ScrollReveal direction="left" className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-100">MAA Srinivasam, Isnapur</h3>
                  <p className="text-xs text-amber-400 font-medium">Mumbai Highway, Hyderabad — Prime Location</p>
                </div>
                <Badge variant="accent">Prime Location</Badge>
              </div>

              <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <div className="flex justify-between items-center text-sm border-b border-stone-800/60 pb-3">
                  <span className="text-stone-300">Mumbai Highway (NH 65)</span>
                  <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">Direct Access</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-stone-800/60 pb-3">
                  <span className="text-stone-300">Outer Ring Road (ORR)</span>
                  <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">5 min drive</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-stone-800/60 pb-3">
                  <span className="text-stone-300">Patancheru Industrial & IT Zone</span>
                  <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">10 min drive</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-stone-300">Gachibowli Financial District</span>
                  <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">25 min drive</span>
                </div>
              </div>

              <div className="text-center pt-2">
                <p className="text-xs text-stone-400 italic">
                  Explore the upcoming Isnapur Municipality growth corridor with strong property value appreciation.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. WHY INVEST SECTION */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              [WHY INVEST]
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Advantages of Investing in MAA Srinivasam
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "High ROI Potential",
                desc: "Rapid appreciation in property values due to strategic location on Mumbai Highway and infrastructure development.",
              },
              {
                title: "Quality Living Environment",
                desc: "Thoughtful design and 15,000 Sq. Ft. premium amenities ensure a comfortable and luxurious lifestyle.",
              },
              {
                title: "Community Living",
                desc: "Be part of a vibrant and close-knit community with ample opportunities to socialize in 3 Center Parks.",
              },
              {
                title: "Transparency & Trust",
                desc: "Vedamsa's legacy ensures complete transparency in every transaction and peace of mind for buyers.",
              },
            ].map((card, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-3 h-full hover:border-amber-500/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                    0{idx + 1}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-stone-100">{card.title}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed font-light">{card.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRUSTED BUILDER SECTION */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-stone-900 to-stone-950 border border-stone-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                [TRUSTED BUILDER]
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Vedamsa — Nearly 30 Years of Excellence
              </h2>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                When you think of trust, quality, and reliability in the construction industry, <strong>Vedamsa</strong> is a name that stands tall in Hyderabad. With nearly three decades of experience, Vedamsa has built a reputation as a premier construction company known for its commitment to customer satisfaction and excellence.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 text-center">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-amber-400 block">30+</span>
                <span className="text-xs text-stone-400 uppercase tracking-widest mt-1 block">Years of Excellence</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 text-center">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-amber-400 block">3000+</span>
                <span className="text-xs text-stone-400 uppercase tracking-widest mt-1 block">Happy Customers</span>
              </div>
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 text-center">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-amber-400 block">100%</span>
                <span className="text-xs text-stone-400 uppercase tracking-widest mt-1 block">Transparency & Trust</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LEAD GEN & SITE VISIT FORM SECTION */}
      <section id="lead-gen" className="py-24 bg-stone-900/60 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="accent">Your Dream Home Awaits</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Download Brochure & Schedule Site Visit
            </h2>
            <p className="text-amber-400 font-serif text-lg font-semibold">
              Starting from ₹59.99 Lakhs • 2 & 3 BHK Luxury Apartments in Isnapur, Hyderabad
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-stone-950 border border-stone-800 shadow-2xl">
            <EnquiryForm defaultProject="MAA Srinivasam (Isnapur)" />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <a
              href="tel:9848448474"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 fill-stone-950" />
              <span>Call Direct: 984-844-8474</span>
            </a>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
