import React from "react";
import Link from "next/link";
import Image from "next/image";
import { company, projects, faqs, testimonials } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { AboutCarousel } from "@/components/sections/AboutCarousel";
import { GalleryCarousel } from "@/components/sections/GalleryCarousel";
import {
  Phone,
  MapPin,
  CheckCircle2,
  Dumbbell,
  Sparkles,
  Users,
  Smile,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  HelpCircle,
  PhoneCall,
  CalendarCheck,
  Check,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema, generateFaqSchema } from "@/lib/json-ld";

export default function HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([{ name: "Home", url: "/" }]);
  const faqSchema = generateFaqSchema(faqs);

  return (
    <>
      <JsonLd data={[breadcrumbSchema, faqSchema]} />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-stone-950 pt-10 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.jpg"
            alt="Shree Ananda Varahi Developers Luxury Apartments in Narsingi and Isnapur"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <ScrollReveal direction="down">
            <Badge variant="accent" className="px-4 py-1.5 rounded-full border-amber-500/30 bg-amber-500/10 text-amber-300 font-semibold tracking-wider">
              Shree Ananda Varahi Developers
            </Badge>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-100 tracking-tight leading-[1.1] max-w-5xl mx-auto">
              Luxury Apartments in <span className="gold-gradient-text">Narsingi & Isnapur</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="text-2xl sm:text-3xl font-serif text-amber-400 font-semibold">
              Live the Life You Deserve • Prime West Hyderabad Locations
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-base sm:text-lg text-stone-300 max-w-3xl mx-auto leading-relaxed font-light">
              Welcome to <strong>Shree Ananda Varahi Developers</strong>, where modern architecture, comfortable living, and thoughtful amenities come together in <strong>Narsingi, Isnapur, Manikonda & Kollur</strong>.
            </p>
            <p className="text-sm sm:text-base text-stone-400 max-w-3xl mx-auto mt-3 font-light">
              Discover beautifully crafted <strong>2 & 3 BHK luxury apartments & villas</strong>, offering spacious layouts from <strong>1,200 to 1,750 sq. ft.</strong> and gated villa footprints up to <strong>3,558 sq. ft.</strong>
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="tel:9848448474"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-base shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 fill-stone-950" />
              <span>CALL NOW: 984-844-8474</span>
            </a>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto rounded-full border-stone-700 bg-stone-900/80 backdrop-blur-md text-stone-200 hover:bg-stone-800">
              <Link href="#lead-gen">BOOK A SITE VISIT</Link>
            </Button>
          </ScrollReveal>

          {/* Hero Highlights Pill Row */}
          <ScrollReveal delay={0.4} className="pt-8 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 max-w-5xl mx-auto border-t border-stone-800/80 text-xs">
            {[
              "Narsingi & Isnapur",
              "2 & 3 BHK Luxury",
              "1,200 – 1,750 Sq. Ft.",
              "20+ Modern Amenities",
              "Quality Construction",
              "Peaceful Living",
              "Few Flats Available",
            ].map((highlight, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-stone-900/60 border border-stone-800 text-stone-300 font-medium">
                {highlight}
              </div>
            ))}
          </ScrollReveal>

          {/* Price Callout Banner */}
          <ScrollReveal delay={0.45} className="inline-block bg-amber-500/10 border border-amber-500/40 px-6 py-3 rounded-2xl text-amber-300 font-serif text-lg font-bold">
            Starting Price: <span className="text-white text-xl">₹7,500 / Sq. Ft.*</span>
            <span className="text-[10px] text-amber-400/90 font-sans font-normal block mt-0.5">*Terms & Conditions Apply</span>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section className="py-24 bg-stone-950 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="right" className="space-y-6">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              About Shree Ananda Varahi Developers
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-100 leading-tight">
              Building Trust. Crafting Superior Lifestyles in Narsingi & Isnapur.
            </h2>
            <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
              <p>
                <strong>Shree Ananda Varahi Developers</strong> is committed to creating benchmark residential developments in prime West Hyderabad locations including <strong>Narsingi, Isnapur, Manikonda, Kollur, and Patancheru</strong>.
              </p>
              <p>
                We focus on developing communities that integrate modern architectural design, efficient spatial planning, top-tier construction materials, and rich lifestyle amenities.
              </p>
              <p>
                A home is where your family&apos;s story unfolds. That is why every project we build—from boutique apartments in Narsingi to 15,000 sq.ft. clubhouse communities in Isnapur—is engineered for longevity, comfort, and peace of mind.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-1.5">
                <h4 className="font-serif text-base font-bold text-amber-400">Our Vision</h4>
                <p className="text-stone-400 text-xs leading-relaxed">
                  To deliver iconic residential communities across Narsingi, Isnapur, and West Hyderabad that guarantee high resale appreciation and modern living comfort.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-1.5">
                <h4 className="font-serif text-base font-bold text-amber-400">Our Mission</h4>
                <p className="text-stone-400 text-xs leading-relaxed">
                  To provide transparent pricing, premium specifications, robust amenities, and timely project delivery without compromise.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Ongoing Projects Carousel (Link-Free Visual Showcase) */}
          <ScrollReveal direction="left">
            <AboutCarousel />
          </ScrollReveal>
        </div>
      </section>

      {/* 3. PROJECT OVERVIEW SECTION (ONGOING & COMPLETED ROWS) */}
      <section className="py-24 bg-stone-900/60 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Complete Portfolio
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              Our Ongoing & Completed Projects
            </h2>
            <p className="text-stone-300 text-base leading-relaxed font-light">
              Explore our curated portfolio of residential developments across <strong>Narsingi, Isnapur, Manikonda, Kollur, and Bahadurpally</strong>. Click on any project to view complete floor plans, location maps, and specifications.
            </p>
          </div>

          {/* ROW 1: ONGOING PROJECTS */}
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-amber-400 animate-ping" />
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">
                  Ongoing Projects
                </h3>
              </div>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                Active Developments
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Ongoing 1: Vinayakas Serene Meadows (Narsingi) */}
              <ScrollReveal delay={0.1}>
                <div className="group rounded-3xl bg-stone-950 border border-stone-800 overflow-hidden hover:border-amber-500/50 transition-all flex flex-col justify-between h-full shadow-xl">
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src="/images/vinayakas-serene-meadows-elevation.jpg"
                        alt="Vinayakas Serene Meadows Narsingi"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="p-6 space-y-3">
                      <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        Narsingi, West Hyderabad
                      </span>
                      <h4 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                        Vinayakas Serene Meadows
                      </h4>
                      <p className="text-stone-400 text-xs leading-relaxed font-light line-clamp-2">
                        Boutique community of 30 exclusive luxury units (1,200 – 1,750 sq.ft) with TS-RERA approval in prime Narsingi.
                      </p>

                      <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                        <span className="text-xs font-medium text-stone-400">Configuration</span>
                        <span className="text-xs font-semibold text-amber-400">2 & 3 BHK Luxury</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Button asChild className="w-full rounded-full bg-stone-900 hover:bg-amber-500 hover:text-stone-950 border border-stone-700 font-semibold text-xs transition-all">
                      <Link href="/projects/vinayakas-serene-meadows" className="flex items-center justify-center gap-2">
                        <span>Explore Serene Meadows</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>

              {/* Ongoing 2: Vedamsa MAA Srinivasam (Isnapur) */}
              <ScrollReveal delay={0.2}>
                <div className="group rounded-3xl bg-stone-950 border border-stone-800 overflow-hidden hover:border-amber-500/50 transition-all flex flex-col justify-between h-full shadow-xl">
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src="/images/maa-srinivasam-clubhouse.jpg"
                        alt="Vedamsa MAA Srinivasam Isnapur"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="p-6 space-y-3">
                      <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        Isnapur, Mumbai Highway
                      </span>
                      <h4 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                        Vedamsa MAA Srinivasam
                      </h4>
                      <p className="text-stone-400 text-xs leading-relaxed font-light line-clamp-2">
                        Landmark residential community with 15,000 Sq. Ft. Clubhouse, 3 Center Parks, and EV charging in every parking space.
                      </p>

                      <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                        <span className="text-xs font-medium text-stone-400">Configuration</span>
                        <span className="text-xs font-semibold text-amber-400">2 & 3 BHK Luxury</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Button asChild className="w-full rounded-full bg-stone-900 hover:bg-amber-500 hover:text-stone-950 border border-stone-700 font-semibold text-xs transition-all">
                      <Link href="/projects/maa-srinivasam-isnapur" className="flex items-center justify-center gap-2">
                        <span>Explore MAA Srinivasam</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>

              {/* Ongoing 3: Ayodhya Villas (Kollur) */}
              <ScrollReveal delay={0.3}>
                <div className="group rounded-3xl bg-stone-950 border border-stone-800 overflow-hidden hover:border-amber-500/50 transition-all flex flex-col justify-between h-full shadow-xl">
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src="/images/ayodhya-villas-elevation.png"
                        alt="Ayodhya Villas Patighanpur Kollur"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="p-6 space-y-3">
                      <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        Patighanpur, Kollur near ORR Exits 2 & 3
                      </span>
                      <h4 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                        Ayodhya Villas
                      </h4>
                      <p className="text-stone-400 text-xs leading-relaxed font-light line-clamp-2">
                        146 exclusive 3 BHK luxury villas (3,520 – 3,558 sq.ft) with private Theatre Room by Raja Developers And Builders.
                      </p>

                      <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                        <span className="text-xs font-medium text-stone-400">Configuration</span>
                        <span className="text-xs font-semibold text-amber-400">3 BHK Villa + Theatre</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Button asChild className="w-full rounded-full bg-stone-900 hover:bg-amber-500 hover:text-stone-950 border border-stone-700 font-semibold text-xs transition-all">
                      <Link href="/projects/ayodhya-villas" className="flex items-center justify-center gap-2">
                        <span>Explore Ayodhya Villas</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* ROW 2: COMPLETED PROJECTS */}
          <div className="space-y-8 pt-8">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">
                  Completed Projects
                </h3>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                Delivered Landmarks
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Completed 1: Platinum Vista */}
              <ScrollReveal delay={0.1}>
                <div className="group rounded-3xl bg-stone-950 border border-stone-800 overflow-hidden hover:border-emerald-500/50 transition-all flex flex-col justify-between h-full shadow-xl">
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src="/images/platinum-vista-elevation.png"
                        alt="Platinum Vista Manikonda"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="p-6 space-y-3">
                      <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        Lanco Hills Lake, Manikonda
                      </span>
                      <h4 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                        Platinum Vista II Block A
                      </h4>
                      <p className="text-stone-400 text-xs leading-relaxed font-light line-clamp-2">
                        Boutique luxury 2 BHK residences (1,250 – 1,260 SFT) near Kairos Global School with solar power & mini gym.
                      </p>

                      <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                        <span className="text-xs font-medium text-stone-400">Configuration</span>
                        <span className="text-xs font-semibold text-stone-300">2 BHK Luxury</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Button asChild className="w-full rounded-full bg-stone-900 hover:bg-emerald-500 hover:text-stone-950 border border-stone-700 font-semibold text-xs transition-all">
                      <Link href="/projects/platinum-vista" className="flex items-center justify-center gap-2">
                        <span>Explore Platinum Vista</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>

              {/* Completed 2: Platinum Avenue */}
              <ScrollReveal delay={0.2}>
                <div className="group rounded-3xl bg-stone-950 border border-stone-800 overflow-hidden hover:border-emerald-500/50 transition-all flex flex-col justify-between h-full shadow-xl">
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src="/images/platinum-avenue-elevation.png"
                        alt="Platinum Avenue Patancheru"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="p-6 space-y-3">
                      <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        Patancheru, West Hyderabad
                      </span>
                      <h4 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                        Platinum Avenue I II III IV
                      </h4>
                      <p className="text-stone-400 text-xs leading-relaxed font-light line-clamp-2">
                        Spacious 2 BHK community (725 to 1,000 SFT) near ORR Exit 3 & Mumbai Highway with solar power, gym & indoor games.
                      </p>

                      <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                        <span className="text-xs font-medium text-stone-400">Configuration</span>
                        <span className="text-xs font-semibold text-stone-300">2 BHK (4 Blocks)</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Button asChild className="w-full rounded-full bg-stone-900 hover:bg-emerald-500 hover:text-stone-950 border border-stone-700 font-semibold text-xs transition-all">
                      <Link href="/projects/platinum-avenue" className="flex items-center justify-center gap-2">
                        <span>Explore Platinum Avenue</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>

              {/* Completed 3: Yaadaadri Nestila */}
              <ScrollReveal delay={0.3}>
                <div className="group rounded-3xl bg-stone-950 border border-stone-800 overflow-hidden hover:border-emerald-500/50 transition-all flex flex-col justify-between h-full shadow-xl">
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src="/images/yaadaadri-nestila-elevation.png"
                        alt="Yaadaadri Nestila Bahadurpally"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="p-6 space-y-3">
                      <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        Bahadurpally, Hyderabad
                      </span>
                      <h4 className="font-serif text-xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                        Yaadaadri Nestila
                      </h4>
                      <p className="text-stone-400 text-xs leading-relaxed font-light line-clamp-2">
                        Well-planned 2 & 3 BHK residences (1,150 – 1,600 sq.ft) with passenger & service lifts, generator backup & STP near Tech Mahindra SEZ.
                      </p>

                      <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                        <span className="text-xs font-medium text-stone-400">Configuration</span>
                        <span className="text-xs font-semibold text-stone-300">2 & 3 BHK Units</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Button asChild className="w-full rounded-full bg-stone-900 hover:bg-emerald-500 hover:text-stone-950 border border-stone-700 font-semibold text-xs transition-all">
                      <Link href="/projects/yaadaadri-nestila" className="flex items-center justify-center gap-2">
                        <span>Explore Yaadaadri Nestila</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5. ONGOING PROJECTS TESTIMONIALS (SINGLE ROW) */}
      <section className="py-24 bg-stone-950 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Ongoing Project Homebuyer Testimonials
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
              What Homebuyers Say About Our Ongoing Projects
            </h2>
            <p className="text-stone-300 text-base leading-relaxed font-light">
              Real feedback from families who chose our ongoing developments across <strong>Narsingi, Isnapur, and Kollur</strong>.
            </p>
          </div>

          {/* Single Row Grid of 3 Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1: Vinayakas Serene Meadows (Narsingi) */}
            <ScrollReveal delay={0.1}>
              <div className="p-8 rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/50 transition-all flex flex-col justify-between h-full space-y-6 shadow-xl relative group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                      Vinayakas Serene Meadows
                    </span>
                    <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                      ★★★★★
                    </div>
                  </div>
                  <p className="text-stone-300 text-sm leading-relaxed italic font-light">
                    &quot;Booking our 3 BHK flat at Vinayakas Serene Meadows in Narsingi was our best decision. Only 30 exclusive units, TS-RERA approval (P02400008573), and 3 mins to the ORR toll plaza!&quot;
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-stone-100 text-base">Rajeshwar & Srilatha Reddy</h4>
                    <span className="text-xs text-amber-400 font-medium">Homebuyers • Narsingi</span>
                  </div>
                  <MapPin className="w-5 h-5 text-stone-600 group-hover:text-amber-400 transition-colors" />
                </div>
              </div>
            </ScrollReveal>

            {/* Testimonial 2: Vedamsa MAA Srinivasam (Isnapur) */}
            <ScrollReveal delay={0.2}>
              <div className="p-8 rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/50 transition-all flex flex-col justify-between h-full space-y-6 shadow-xl relative group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                      Vedamsa MAA Srinivasam
                    </span>
                    <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                      ★★★★★
                    </div>
                  </div>
                  <p className="text-stone-300 text-sm leading-relaxed italic font-light">
                    &quot;Vedamsa MAA Srinivasam in Isnapur is truly world-class. The 15,000 Sq. Ft. Clubhouse, 3 Center Parks, and EV charging points in every parking bay make living here effortless.&quot;
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-stone-100 text-base">Dr. Anjaneyulu & Swathi K.</h4>
                    <span className="text-xs text-amber-400 font-medium">Homebuyers • Isnapur</span>
                  </div>
                  <MapPin className="w-5 h-5 text-stone-600 group-hover:text-amber-400 transition-colors" />
                </div>
              </div>
            </ScrollReveal>

            {/* Testimonial 3: Ayodhya Villas (Kollur) */}
            <ScrollReveal delay={0.3}>
              <div className="p-8 rounded-3xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/50 transition-all flex flex-col justify-between h-full space-y-6 shadow-xl relative group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                      Ayodhya Villas
                    </span>
                    <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                      ★★★★★
                    </div>
                  </div>
                  <p className="text-stone-300 text-sm leading-relaxed italic font-light">
                    &quot;Our 3 BHK luxury villa with private Theatre Room at Ayodhya Villas in Kollur is pure luxury. Samashti International School is 3 mins away and ORR Exit 2/3 gives 10-min access to Neopolis!&quot;
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-stone-100 text-base">Srinivas Rao & Family</h4>
                    <span className="text-xs text-amber-400 font-medium">Villa Owners • Kollur</span>
                  </div>
                  <MapPin className="w-5 h-5 text-stone-600 group-hover:text-amber-400 transition-colors" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE OUR APARTMENTS? */}
      <section className="py-24 bg-stone-950 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Why Choose Us
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Designed Around Your Lifestyle
            </h2>
            <p className="text-stone-400 text-sm">
              Choosing a home is an important decision. Our project brings together the features that modern families look for in a comfortable and convenient home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Prime Location",
                desc: "Enjoy the advantage of living in Narsingi, a rapidly developing residential destination in Hyderabad with swift ORR access.",
              },
              {
                title: "Spacious Homes",
                desc: "Choose from thoughtfully planned 2 & 3 BHK apartments ranging from 1,200 to 1,750 Sq. Ft. designed for daylight and air flow.",
              },
              {
                title: "Modern Amenities",
                desc: "Enjoy lifestyle amenities designed to provide recreation, fitness and community experiences within your residential environment.",
              },
              {
                title: "Quality Construction",
                desc: "Our focus is on quality construction and thoughtful design to create homes built for comfortable long-term living.",
              },
              {
                title: "Peaceful Living",
                desc: "Experience a residential environment designed to offer a balance between urban convenience and peaceful family living.",
              },
              {
                title: "Lasting Value",
                desc: "Strategic position in Narsingi ensures strong ongoing asset appreciation and exceptional residential comfort.",
              },
            ].map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="p-8 rounded-2xl bg-stone-900 border border-stone-800 space-y-3 h-full hover:border-amber-500/40 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-stone-100">{item.title}</h3>
                  <p className="text-stone-400 text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AMENITIES */}
      <section className="py-24 bg-stone-900/60 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Modern Facilities
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Everything You Need for a Better Lifestyle
            </h2>
            <p className="text-stone-400 text-sm">
              Our project offers lifestyle amenities designed to make everyday living more enjoyable and convenient.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-4 text-center group hover:border-amber-500/40 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto group-hover:scale-110 transition-transform">
                <Smile className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-100">Play Area</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                A dedicated space where children can play, have fun and enjoy outdoor activities safely.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-4 text-center group hover:border-amber-500/40 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-100">Function Hall</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                A convenient space for family celebrations, gatherings and special occasions.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-4 text-center group hover:border-amber-500/40 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto group-hover:scale-110 transition-transform">
                <Dumbbell className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-100">Gym</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Stay active and maintain your fitness without having to travel far from home.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-4 text-center group hover:border-amber-500/40 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-100">Spa Room</h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Relax and unwind with a dedicated space designed for rejuvenation and relaxation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. APARTMENT CONFIGURATIONS */}
      <section className="py-24 bg-stone-950 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Floor Plans & Layouts
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Apartment Configurations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <Badge variant="secondary">2 BHK Apartments</Badge>
              <h3 className="font-serif text-2xl font-bold text-stone-100">Comfortable 2 BHK Homes</h3>
              <p className="text-stone-300 text-sm leading-relaxed font-light">
                Comfortable and thoughtfully designed 2 BHK homes suitable for families looking for modern living spaces with practical layouts.
              </p>
              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-xs text-amber-400 font-semibold">
                Available Sizes: Part of the 1,200 Sq. Ft. range.
              </div>
              <Button asChild variant="outline" className="w-full rounded-full border-stone-700 bg-stone-950 text-stone-200">
                <a href="tel:9848448474">Contact Sales for 2 BHK Floor Plans</a>
              </Button>
            </div>

            <div className="p-8 rounded-3xl bg-stone-900 border border-stone-800 space-y-6">
              <Badge variant="secondary">3 BHK Apartments</Badge>
              <h3 className="font-serif text-2xl font-bold text-stone-100">Spacious 3 BHK Residences</h3>
              <p className="text-stone-300 text-sm leading-relaxed font-light">
                Spacious 3 BHK residences designed for families who want additional living space, comfort, privacy and extra room to grow.
              </p>
              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-xs text-amber-400 font-semibold">
                Available Sizes: Part of the 1,400 - 1,750 Sq. Ft. range.
              </div>
              <Button asChild variant="secondary" className="w-full rounded-full">
                <a href="tel:9848448474">Contact Sales for 3 BHK Floor Plans</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LOCATION */}
      <section className="py-24 bg-stone-900/60 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Prime Connectivity
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 leading-tight">
              Live in Narsingi. Stay Connected to Hyderabad.
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed font-light">
              Narsingi has emerged as one of Hyderabad’s sought-after residential destinations, offering a blend of urban connectivity and residential comfort.
            </p>
            <p className="text-stone-400 text-sm leading-relaxed font-light">
              Our project is positioned to provide residents with the convenience of city living while offering a peaceful environment to come home to.
            </p>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">Location Advantages</h4>
              {[
                "Prime Narsingi location",
                "Growing residential neighbourhood",
                "Convenient access to major parts of Hyderabad & ORR",
                "Suitable for families and IT professionals",
                "Excellent potential for future asset growth",
              ].map((adv, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-stone-300">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{adv}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-stone-950 border border-stone-800 space-y-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-100">Location Map & Directions</h3>
            <p className="text-stone-400 text-sm font-light">
              For exact project location, GPS directions, and site visit guidance, reach out directly to our sales lead.
            </p>
            <a
              href="tel:9848448474"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call 984-844-8474 for Directions</span>
            </a>
          </div>
        </div>
      </section>

      {/* 8. QUALITY & CONSTRUCTION */}
      <section className="py-24 bg-stone-950 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Uncompromising Standards
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Quality You Can See. Confidence You Can Feel.
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed font-light">
              At Shree Ananda Varahi Developers, we believe quality should be at the heart of every home. From planning and design to construction and finishing, our objective is to create homes that offer comfort, functionality and lasting value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              "Thoughtful Planning",
              "Modern Architectural Design",
              "Quality-Focused Construction",
              "Functional Living Spaces",
              "Customer Satisfaction",
            ].map((commit, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-stone-900 border border-stone-800 text-center space-y-3">
                <ShieldCheck className="w-8 h-8 text-amber-400 mx-auto" />
                <h4 className="font-serif text-base font-bold text-stone-100">{commit}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GALLERY SECTION */}
      <section className="py-24 bg-stone-900/60 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Visual Showcase
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Explore Your Future Home
            </h2>
            <p className="text-stone-400 text-sm">
              Take a closer look at the architecture, interiors, amenities and surroundings of our luxury apartment project in Narsingi.
            </p>
          </div>

          <GalleryCarousel />
        </div>
      </section>

      {/* 10. PRICING SECTION */}
      <section className="py-24 bg-stone-950 border-t border-stone-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <Badge variant="accent">Transparent Investment</Badge>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
            Your Dream Home Starts Here
          </h2>
          <div className="p-8 rounded-3xl bg-stone-900 border border-amber-500/40 space-y-4 max-w-xl mx-auto shadow-xl">
            <span className="text-xs text-stone-400 uppercase tracking-widest block">Advertised Starting Price</span>
            <span className="text-4xl font-serif font-bold text-amber-400 block">₹7,500 / Sq. Ft.*</span>
            <p className="text-sm text-stone-300">
              Spacious 2 & 3 BHK luxury apartments ranging from <strong>1,200 to 1,750 Sq. Ft.</strong>
            </p>
            <p className="text-xs text-stone-400 italic">
              As availability is limited, interested buyers are encouraged to contact our team for the latest availability, detailed pricing and apartment options.
            </p>
            <p className="text-xs text-amber-400/90 font-medium border-t border-stone-800 pt-2">
              *Terms & Conditions Apply. All prices are subject to developer terms & availability.
            </p>
            <a
              href="tel:9848448474"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition-colors mt-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Sales: 984-844-8474</span>
            </a>
          </div>
        </div>
      </section>

      {/* 11. LEAD GENERATION SECTION */}
      <section id="lead-gen" className="py-24 bg-stone-900/80 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Direct Sales Assistance
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 leading-tight">
              Find Your Perfect Home in Narsingi
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed font-light">
              Looking for a modern 2 or 3 BHK apartment in Narsingi? Share your details with us and our team will help you with:
            </p>

            <ul className="space-y-2.5 text-sm text-stone-300">
              {[
                "Available apartments & units",
                "Detailed 2 & 3 BHK floor plans",
                "Pricing details & payment schedules",
                "Project specifications & finishing",
                "Amenities walk-through",
                "Location & connectivity details",
                "Personalized site visit assistance",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-stone-950 border border-stone-800 shadow-2xl">
            <h3 className="font-serif text-2xl font-bold text-stone-100 mb-6">
              Enquire Now & Request Callback
            </h3>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* 12. CONTACT US SECTION */}
      <section className="py-24 bg-stone-950 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3 max-w-2xl mx-auto">
            <Badge variant="accent">Let’s Find Your New Home</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Contact Shree Ananda Varahi Developers
            </h2>
            <p className="text-stone-400 text-sm">
              Have questions about our apartments in Narsingi? Our sales team is ready to assist you with project details, availability, pricing and site visits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto items-stretch">
            <a
              href="tel:9848448474"
              className="group p-8 rounded-2xl bg-stone-900/90 border border-stone-800 hover:border-amber-500/50 hover:bg-stone-900 transition-all duration-300 flex flex-col items-center text-center space-y-4 hover:-translate-y-1 shadow-lg hover:shadow-amber-500/10 block"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500/20 transition-all duration-300">
                <PhoneCall className="w-6 h-6 text-amber-400" />
              </div>
              <div className="space-y-1.5 flex-1 flex flex-col justify-center">
                <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                  CALL NOW
                </h3>
                <p className="text-amber-400 font-bold text-xl sm:text-2xl tracking-wide">
                  984-844-8474
                </p>
                <p className="text-stone-400 text-xs pt-1">
                  Speak directly with our project advisory team
                </p>
              </div>
            </a>

            <a
              href="#lead-gen"
              className="group p-8 rounded-2xl bg-stone-900/90 border border-stone-800 hover:border-amber-500/50 hover:bg-stone-900 transition-all duration-300 flex flex-col items-center text-center space-y-4 hover:-translate-y-1 shadow-lg hover:shadow-amber-500/10 block"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500/20 transition-all duration-300">
                <CalendarCheck className="w-6 h-6 text-amber-400" />
              </div>
              <div className="space-y-1.5 flex-1 flex flex-col justify-center">
                <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                  BOOK A SITE VISIT
                </h3>
                <p className="text-amber-400 font-bold text-xl sm:text-2xl tracking-wide">
                  Schedule Tour
                </p>
                <p className="text-stone-400 text-xs pt-1">
                  Schedule an architect-guided site tour
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 13. FAQ SECTION */}
      <section className="py-24 bg-stone-900/60 border-t border-stone-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Got Questions?
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="bg-stone-950 p-8 rounded-3xl border border-stone-800">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`}>
                  <AccordionTrigger className="text-stone-100 text-left font-serif text-lg">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-stone-300 font-light leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* 14. WEBSITE CALL-TO-ACTION */}
      <section className="py-20 bg-gradient-to-r from-amber-600/20 via-stone-950 to-amber-600/20 border-t border-amber-500/30 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100">
            Your Dream Home Is Waiting
          </h2>
          <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            A beautiful home. A prime location. Modern amenities. A lifestyle designed around you. Discover luxury apartments in Narsingi with Shree Ananda Varahi Developers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="tel:9848448474"
              className="px-8 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-base shadow-lg transition-colors flex items-center gap-2"
            >
              <Phone className="w-5 h-5 fill-stone-950" />
              <span>Call 984-844-8474 Today</span>
            </a>
            <Button asChild size="lg" variant="outline" className="rounded-full border-stone-700 bg-stone-900 text-stone-200">
              <Link href="#lead-gen">BOOK A SITE VISIT</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
