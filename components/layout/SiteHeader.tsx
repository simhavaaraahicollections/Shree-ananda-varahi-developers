"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { company } from "@/lib/data";
import { Menu, X, Phone, ArrowUpRight, ChevronDown, Sparkles, Building2, CheckCircle2, Flame, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const ongoingProjects = [
  {
    name: "Vinayakas Serene Meadows",
    location: "Narsingi, Hyderabad",
    href: "/projects/vinayakas-serene-meadows",
    badge: "Ongoing",
    type: "2 & 3 BHK Luxury",
    highlight: "RERA: P02400008573",
  },
  {
    name: "MAA Srinivasam",
    location: "Isnapur, Patancheru",
    href: "/projects/maa-srinivasam-isnapur",
    badge: "Ongoing",
    type: "2 & 3 BHK Luxury",
    highlight: "15,000 Sq.Ft. Clubhouse",
  },
  {
    name: "Ayodhya Villas",
    location: "Patighanpur, Kollur",
    href: "/projects/ayodhya-villas",
    badge: "Ongoing",
    type: "3 BHK Villa + Theatre",
    highlight: "146 Villas",
  },
];

const completedProjects = [
  {
    name: "Platinum Vista",
    location: "Lanco Hills Lake, Manikonda",
    href: "/projects/platinum-vista",
    badge: "Completed",
    type: "2 BHK Luxury",
    highlight: "P02400009101",
  },
  {
    name: "Platinum Avenue",
    location: "Patancheru, West Hyderabad",
    href: "/projects/platinum-avenue",
    badge: "Completed",
    type: "2 BHK (4 Blocks)",
    highlight: "60 Units",
  },
  {
    name: "Yaadaadri Nestila",
    location: "Bahadurpally, Hyderabad",
    href: "/projects/yaadaadri-nestila",
    badge: "Completed",
    type: "2 & 3 BHK Apartments",
    highlight: "1 Tower",
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-stone-900/95 backdrop-blur-md shadow-xl py-3 border-b border-stone-800"
        : "bg-gradient-to-b from-stone-950/95 via-stone-950/80 to-transparent py-4"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden border border-amber-500/40 group-hover:border-amber-400 transition-colors shrink-0 bg-stone-900 shadow-md">
            <Image
              src="/favicon.jpeg"
              alt="Shree Ananda Varahi Logo"
              fill
              className="object-cover"
              sizes="40px"
              priority
            />
          </div>
          <div>
            <span className="font-serif text-sm sm:text-base font-bold text-stone-100 tracking-tight block leading-tight group-hover:text-amber-300 transition-colors">
              Shree Ananda Varahi
            </span>
            <span className="text-[9px] sm:text-[10px] text-amber-400 font-sans tracking-widest uppercase block font-semibold">
              Developers • Madhura Nagar
            </span>
          </div>
        </Link>

        {/* Clean Desktop Navigation (Project Names Removed From Top Bar) */}
        <nav className="hidden lg:flex items-center gap-1 bg-stone-900/90 px-3.5 py-1.5 rounded-full border border-stone-800/90 backdrop-blur-md shadow-inner">
          <Link
            href="/"
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${pathname === "/"
              ? "bg-amber-500 text-stone-950 shadow-sm"
              : "text-stone-300 hover:text-white hover:bg-stone-800/80"
              }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${pathname === "/about"
              ? "bg-amber-500 text-stone-950 shadow-sm"
              : "text-stone-300 hover:text-white hover:bg-stone-800/80"
              }`}
          >
            About Us
          </Link>

          {/* Grouped Projects Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link
              href="/services"
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all inline-flex items-center gap-1.5 ${pathname?.startsWith("/projects") || pathname === "/services"
                ? "bg-amber-500 text-stone-950 shadow-sm font-bold"
                : "text-stone-300 hover:text-white hover:bg-stone-800/80"
                }`}
            >
              <span>Projects</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
            </Link>

            {/* Mega Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] bg-stone-900/95 backdrop-blur-xl border border-stone-800 rounded-3xl shadow-2xl p-5 grid grid-cols-2 gap-6 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {/* Column 1: Ongoing Projects */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">Completed Projects</span>
                    </div>
                    {/* <span className="text-[10px] text-stone-400 font-semibold bg-stone-800 px-2 py-0.5 rounded-full">5 Active</span> */}
                  </div>

                  <div className="space-y-1.5">
                    {ongoingProjects.map((p, idx) => (
                      <Link
                        key={idx}
                        href={p.href}
                        onClick={() => setDropdownOpen(false)}
                        className="p-2.5 rounded-2xl hover:bg-stone-800/90 transition-all block group border border-transparent hover:border-amber-500/20"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs font-bold text-stone-100 group-hover:text-amber-300 transition-colors block">
                              {p.name}
                            </span>
                            <span className="text-[10px] text-stone-400 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-2.5 h-2.5 text-amber-400" />
                              {p.location}
                            </span>
                          </div>
                          {/* <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold shrink-0">
                            {p.badge}
                          </span> */}
                        </div>
                        {/* <span className="text-[10px] text-amber-400/80 font-medium block mt-1">
                          {p.highlight}
                        </span> */}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Column 2: Completed Projects & Overview */}
                <div className="space-y-3 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">Ongoing Projects</span>
                      </div>
                      {/* <span className="text-[10px] text-stone-400 font-semibold bg-stone-800 px-2 py-0.5 rounded-full">Delivered</span> */}
                    </div>

                    <div className="space-y-1.5">
                      {completedProjects.map((p, idx) => (
                        <Link
                          key={idx}
                          href={p.href}
                          onClick={() => setDropdownOpen(false)}
                          className="p-2.5 rounded-2xl hover:bg-stone-800/90 transition-all block group border border-transparent hover:border-emerald-500/20"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-xs font-bold text-stone-100 group-hover:text-emerald-300 transition-colors block">
                                {p.name}
                              </span>
                              <span className="text-[10px] text-stone-400 flex items-center gap-1 mt-0.5">
                                <MapPin className="w-2.5 h-2.5 text-amber-400" />
                                {p.location}
                              </span>
                            </div>
                            {/* <span className="text-[9px] bg-stone-800 text-stone-300 border border-stone-700 px-2 py-0.5 rounded-full font-semibold shrink-0">
                              {p.badge}
                            </span> */}
                          </div>
                          {/* <span className="text-[10px] text-emerald-400/80 font-medium block mt-1">
                            {p.highlight}
                          </span> */}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Catalogue Footer Banner */}
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/10 to-stone-950 border border-amber-500/30 text-left space-y-1 mt-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">Full Portfolio</span>
                    <Link
                      href="/services"
                      onClick={() => setDropdownOpen(false)}
                      className="text-xs font-bold text-stone-100 hover:text-amber-300 flex items-center justify-between"
                    >
                      <span>Explore All Project Overviews</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                    </Link>
                    <span className="text-[9px] text-stone-400 font-light block pt-1 border-t border-stone-800/60">
                      *Terms & Conditions Apply on all prices & offers.
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/blog"
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${pathname === "/blog"
              ? "bg-amber-500 text-stone-950 shadow-sm"
              : "text-stone-300 hover:text-white hover:bg-stone-800/80"
              }`}
          >
            Blogs
          </Link>

          <Link
            href="/contact"
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${pathname === "/contact"
              ? "bg-amber-500 text-stone-950 shadow-sm"
              : "text-stone-300 hover:text-white hover:bg-stone-800/80"
              }`}
          >
            Contact Us
          </Link>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${company.phone}`}
            className="flex items-center gap-2 text-xs font-semibold text-stone-300 hover:text-amber-400 transition-colors px-3 py-1.5 rounded-full border border-stone-800 hover:border-amber-500/40"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>{company.phone}</span>
          </a>

          <Button asChild size="sm" className="rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-4">
            <Link href="/contact" className="gap-1.5">
              <span>Book Visit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-200 hover:text-white focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-amber-400" /> : <Menu className="w-6 h-6 text-stone-200" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-stone-950/98 backdrop-blur-2xl border-b border-stone-800 p-5 space-y-5 max-h-[85vh] overflow-y-auto shadow-2xl animate-in fade-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-stone-800/80">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-center bg-stone-900 text-stone-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-center bg-stone-900 text-stone-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
            >
              About Us
            </Link>
          </div>

          {/* Group 1: Ongoing Projects */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-2 text-[10px] text-amber-400 font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Ongoing Projects</span>
            </div>

            <div className="space-y-1.5">
              {ongoingProjects.map((p, idx) => (
                <Link
                  key={idx}
                  href={p.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 text-stone-200 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="block font-bold text-stone-100">{p.name}</span>
                    <span className="text-[10px] text-stone-400">{p.location}</span>
                  </div>
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-bold uppercase">
                    {p.badge}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Group 2: Completed Projects */}
          <div className="space-y-2 pt-2 border-t border-stone-800/80">
            <div className="flex items-center gap-1.5 px-2 text-[10px] text-amber-400 font-bold uppercase tracking-widest">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>Completed Projects</span>
            </div>

            <div className="space-y-1.5">
              {completedProjects.map((p, idx) => (
                <Link
                  key={idx}
                  href={p.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 text-stone-200 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="block font-bold text-stone-100">{p.name}</span>
                    <span className="text-[10px] text-stone-400">{p.location}</span>
                  </div>
                  <span className="text-[9px] bg-stone-800 text-stone-300 border border-stone-700 px-2 py-0.5 rounded font-bold uppercase">
                    {p.badge}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* General Links & CTA */}
          <div className="pt-3 border-t border-stone-800/80 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-center bg-stone-900 text-amber-400 border border-amber-500/30"
              >
                All Projects
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-center bg-stone-900 text-stone-300"
              >
                Blogs
              </Link>
            </div>

            <Button asChild size="lg" className="w-full rounded-xl bg-amber-500 text-stone-950 font-bold">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Book Site Visit
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
