import React from "react";
import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AboutCarousel } from "@/components/sections/AboutCarousel";
import { managingDirector } from "@/lib/data";
import {
  ShieldCheck,
  CheckCircle,
  Phone,
  Target,
  Compass,
  Award,
  Heart,
  TrendingUp,
  MapPin,
  Check,
  Quote,
  Building2,
  Sparkles,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "About Us | Shree Ananda Varahi Developers",
  description:
    "Shree Ananda Varahi Developers is committed to creating quality residential and commercial spaces designed around modern lifestyles, comfort, and long-term value.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero Header */}
      <section className="relative py-20 bg-stone-950 border-b border-stone-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="accent">Shree Ananda Varahi Developers</Badge>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-4xl mx-auto leading-tight">
            Building Dreams. <span className="gold-gradient-text">Creating Better Communities.</span>
          </h1>
          <p className="text-stone-300 text-lg font-light max-w-3xl mx-auto leading-relaxed">
            <strong>Shree Ananda Varahi Developers</strong> is committed to creating quality residential and commercial spaces designed around modern lifestyles, comfort, and long-term value. We believe that a property is more than just a structure—it is a place where people build their future, create memories, and grow their lives.
          </p>
        </div>
      </section>

      {/* Managing Director Leadership Spotlight */}
      <section className="py-24 bg-stone-950 border-b border-stone-800 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-14 rounded-3xl bg-stone-900/90 border border-amber-500/30 backdrop-blur-sm shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Photo Column */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-md">
                  {/* Glowing gold ambient backdrop */}
                  <div className="absolute -inset-2 bg-gradient-to-tr from-amber-500 via-yellow-600 to-amber-400 rounded-[2.5rem] blur-xl opacity-40 group-hover:opacity-75 transition-all duration-700" />
                  
                  {/* Main Portrait Card */}
                  <div className="relative w-full rounded-3xl overflow-hidden border-2 border-amber-500/50 bg-stone-950 shadow-2xl">
                    <img
                      src="/images/sunilkumar-nandikanti.jpeg"
                      alt="Sunilkumar Nandikanti - Managing Director, Shree Ananda Varahi Developers"
                      className="w-full h-[470px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700 block"
                    />
                    
                    {/* Dark gradient vignette overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/25 to-transparent opacity-90" />
                    
                    {/* Top Executive Tag */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3.5 py-1 bg-amber-500/90 text-stone-950 text-xs font-extrabold uppercase tracking-widest rounded-full shadow-lg backdrop-blur-md">
                        Managing Director
                      </span>
                    </div>

                    {/* Bottom Details Pill */}
                    <div className="absolute bottom-4 left-4 right-4 p-4.5 rounded-2xl bg-stone-950/90 backdrop-blur-md border border-amber-500/40 text-left shadow-xl space-y-1">
                      <h3 className="text-stone-100 font-serif font-bold text-xl tracking-tight">
                        {managingDirector.name}
                      </h3>
                      <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider">
                        {managingDirector.title} — <span className="text-stone-300 font-normal">{managingDirector.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text & Message Column */}
              <ScrollReveal direction="left" className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <Badge variant="outline" className="text-amber-400 border-amber-500/30 gap-1.5 py-1 px-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    Executive Leadership
                  </Badge>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 leading-tight">
                    {managingDirector.name}
                  </h2>
                  <p className="text-amber-400 font-medium text-lg">
                    {managingDirector.title} — <span className="text-stone-300 font-normal">{managingDirector.company}</span>
                  </p>
                </div>

                <p className="text-stone-300 text-base leading-relaxed font-light">
                  {managingDirector.bio}
                </p>

                {managingDirector.quote && (
                  <div className="relative p-6 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-stone-200">
                    <Quote className="w-8 h-8 text-amber-500/40 absolute -top-4 -left-2 fill-amber-500/10" />
                    <p className="text-stone-200 font-serif italic text-base sm:text-lg relative z-10 pl-2">
                      "{managingDirector.quote}"
                    </p>
                  </div>
                )}

                {managingDirector.highlights && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-stone-200 font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-amber-400" />
                      Leadership Commitments
                    </h4>
                    <ul className="space-y-2.5 text-stone-300 text-sm font-light">
                      {managingDirector.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </ScrollReveal>

            </div>
          </div>
        </div>
      </section>

      {/* Main Philosophy & Commitment */}
      <section className="py-24 bg-stone-900/60 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="right" className="space-y-6">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Our Core Ethos
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Quality Construction & Transparent Dealings
            </h2>
            <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
              <p>
                With a focus on <strong>quality construction, thoughtful planning, transparent dealings, and customer satisfaction</strong>, we strive to deliver developments that combine functionality, aesthetics, and lasting value.
              </p>
              <p>
                Our projects are planned with careful attention to location, design, infrastructure, and essential amenities, ensuring a comfortable and rewarding experience for homeowners and investors.
              </p>
              <p className="text-amber-300 font-normal italic border-l-2 border-amber-500 pl-4 py-1 bg-amber-500/5 rounded-r-lg">
                "At Shree Ananda Varahi Developers, our goal is simple—to transform your property aspirations into reality through trust, quality, and thoughtful development."
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <AboutCarousel />
          </ScrollReveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Strategic Direction
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Our Vision & Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Vision */}
            <ScrollReveal direction="right">
              <div className="p-8 sm:p-10 rounded-3xl bg-stone-900 border border-stone-800 space-y-6 h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Compass className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-stone-100">Our Vision</h3>
                  <p className="text-stone-300 text-base leading-relaxed font-light">
                    To become a trusted and respected real estate development company by creating well-planned spaces that enhance the quality of life and contribute to the growth of communities.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Mission */}
            <ScrollReveal direction="left">
              <div className="p-8 sm:p-10 rounded-3xl bg-stone-900 border border-stone-800 space-y-6 h-full">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Target className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-stone-100">Our Mission</h3>
                <ul className="space-y-3 text-stone-300 text-sm font-light">
                  {[
                    "To deliver quality projects with reliable construction standards.",
                    "To provide transparent and customer-focused services.",
                    "To develop properties in promising and well-connected locations.",
                    "To create value for homeowners and investors.",
                    "To build long-term relationships through trust and commitment.",
                  ].map((missionItem, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{missionItem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Shree Ananda Varahi Developers? */}
      <section className="py-24 bg-stone-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="outline" className="text-amber-400 border-amber-500/30">
              Why Choose Us
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Why Choose Shree Ananda Varahi Developers?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Quality First",
                desc: "We focus on quality materials, meticulous planning, and rigorous construction standards.",
              },
              {
                icon: Award,
                title: "Trust & Transparency",
                desc: "We believe in clear communication, transparent documentation, and ethical business practices.",
              },
              {
                icon: Heart,
                title: "Customer Satisfaction",
                desc: "Our customers remain at the heart of every project we undertake, from planning to possession.",
              },
              {
                icon: MapPin,
                title: "Strategic Locations",
                desc: "We aim to develop properties in prime areas with strong connectivity and future growth potential.",
              },
              {
                icon: TrendingUp,
                title: "Long-Term Value",
                desc: "Our projects are designed to provide lasting value for both growing families and discerning investors.",
              },
              {
                icon: Check,
                title: "Thoughtful Development",
                desc: "We balance modern architecture, comfortable amenities, and peaceful living environments.",
              },
            ].map((feature, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="p-8 rounded-2xl bg-stone-950 border border-stone-800 space-y-4 h-full hover:border-amber-500/40 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-stone-100">{feature.title}</h3>
                  <p className="text-stone-400 text-sm leading-relaxed font-light">{feature.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-stone-950 border border-amber-500/30 text-center max-w-3xl mx-auto space-y-6">
            <h3 className="font-serif text-2xl font-bold text-stone-100">
              Transform Your Property Aspirations Into Reality
            </h3>
            <p className="text-stone-300 text-sm font-light leading-relaxed">
              Contact our team today to learn more about our ongoing 2 & 3 BHK luxury apartments in Narsingi starting at ₹7,500/Sq. Ft.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href="tel:9848448474"
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 fill-stone-950" />
                <span>Call 984-844-8474</span>
              </a>
              <Button asChild variant="outline" className="w-full sm:w-auto rounded-full border-stone-700 bg-stone-900 text-stone-200">
                <Link href="/contact">Schedule Site Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
