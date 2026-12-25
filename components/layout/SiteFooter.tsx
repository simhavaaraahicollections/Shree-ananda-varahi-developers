import React from "react";
import Link from "next/link";
import Image from "next/image";
import { company } from "@/lib/data";
import { Phone, Mail, MapPin, Globe, Shield, Building } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800/80">
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-amber-500/40 shrink-0 bg-stone-900">
                <Image
                  src="/favicon.jpeg"
                  alt="Shree Ananda Varahi Logo"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div>
                <span className="font-serif text-xl font-bold text-stone-100 tracking-tight block">
                  Shree Ananda Varahi
                </span>
                <span className="text-xs text-amber-400 font-sans tracking-widest uppercase block">
                  Developers • Madhura Nagar
                </span>
              </div>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Shree Ananda Varahi Developers presents Vedamsa Maa Srinivasam — premium 2 & 3 BHK luxury apartments in Narsingi, Hyderabad with 20+ lifestyle amenities.
            </p>
            {/* <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-1.5 text-xs text-stone-400 bg-stone-900 border border-stone-800 px-3 py-1.5 rounded-full">
                <Building className="w-3.5 h-3.5 text-amber-400" />
                <span>Prime Narsingi Location</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-stone-400 bg-stone-900 border border-stone-800 px-3 py-1.5 rounded-full">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <span>Quality Construction</span>
              </div>
            </div> */}
          </div>

          {/* Column 2: Navigation & Ongoing */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Completed Projects</h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li><Link href="/projects/platinum-vista" className="hover:text-amber-400 font-medium transition-colors">Platinum Vista (Manikonda)</Link></li>
              <li><Link href="/projects/platinum-avenue" className="hover:text-amber-400 font-medium transition-colors">Platinum Avenue (Patancheru)</Link></li>
              <li><Link href="/projects/yaadaadri-nestila" className="hover:text-amber-400 font-medium transition-colors">Yaadaadri Nestila (Bahadurpally)</Link></li>
            </ul>
          </div>

          {/* Column 3: Completed & Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Ongoing Projects</h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li><Link href="/projects/vinayakas-serene-meadows" className="hover:text-amber-400 font-medium text-emerald-300 transition-colors">Vinayakas Serene Meadows (Narsingi)</Link></li>
              <li><Link href="/projects/ayodhya-villas" className="hover:text-amber-400 font-medium text-emerald-300 transition-colors">Ayodhya Villas (Kollur)</Link></li>
              <li><Link href="/projects/maa-srinivasam-isnapur" className="hover:text-amber-400 font-medium text-emerald-300 transition-colors">MAA Srinivasam (Isnapur)</Link></li>
              <li className="pt-2 border-t border-stone-800"><Link href="/about" className="hover:text-amber-400 transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-amber-400 transition-colors">All Project Overviews</Link></li>
              <li><Link href="/blog" className="hover:text-amber-400 transition-colors">Blogs & News</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Amenities & Project */}
          {/* <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Vedamsa Maa Srinivasam</h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>2 & 3 BHK Premium Apartments</li>
              <li>1,200 – 1,750 Sq. Ft. Footprint</li>
              <li>20+ Lifestyle Amenities</li>
              <li>Play Area & Children’s Zone</li>
              <li>Function Hall for Family Events</li>
              <li>Fully Equipped Gym & Spa Room</li>
              <li>Promotional Price: ₹59.99L – ₹74.99L*</li>
            </ul>
          </div> */}

          {/* Column 4: Direct Sales Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Sales & Site Visit</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{company.address}, {company.city}, {company.region} {company.postalCode}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:9848448474" className="text-amber-400 font-bold hover:underline">984-844-8474</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="https://shreeanandavarahidevelopers.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                  Shreeanandavarahidevelopers.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Shree Ananda Varahi Developers. All rights reserved. *Terms & Conditions Apply on all prices, offers, dimensions, and specifications.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-stone-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-stone-300 transition-colors">Terms of Service</Link>
            <Link href="/refund-policy" className="hover:text-stone-300 transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
