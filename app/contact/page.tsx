import React from "react";
import { company } from "@/lib/data";
import { constructMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/json-ld";
import { Badge } from "@/components/ui/badge";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Phone, Mail, MapPin, MessageSquare, Clock } from "lucide-react";

export const metadata = constructMetadata({
  title: "Contact & Book Site Visit | Pinnacle Living Design",
  description: "Schedule a private site consultation or visit our corporate office at KK Towers, Madhura Nagar, Hyderabad.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="py-20 bg-stone-950 border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="accent">Direct Communication</Badge>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100 max-w-3xl mx-auto">
            Book a Site Visit or Get in Touch
          </h1>
          <p className="text-stone-300 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Visit our corporate office at KK Towers, Madhura Nagar, Hyderabad or schedule an architect-led tour of our ongoing sites in Narsingi, Kollur & Shadnagar.
          </p>
        </div>
      </section>

      <section className="py-24 bg-stone-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details Column */}
          <div className="space-y-8">
            <div className="space-y-4">
              {/* <Badge variant="outline" className="text-amber-400 border-amber-500/30">Head Office</Badge> */}
              <h2 className="text-3xl font-serif font-bold text-stone-100">Corporate Experience Center</h2>
              {/* <p className="text-stone-300 text-sm leading-relaxed font-light">
                Our sales lounge features 3D architectural models, material sample boards, and structural audit logs.
              </p> */}
            </div>

            <div className="space-y-6 bg-stone-950 p-8 rounded-3xl border border-stone-800">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-100">Address</h4>
                  <p className="text-stone-400 text-sm mt-0.5">{company.address}, {company.city}, {company.region} {company.postalCode}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-100">Phone & Helpline</h4>
                  <a href={company.phoneHref} className="text-amber-400 text-sm font-semibold hover:underline block mt-0.5">
                    {company.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-100">Email Enquiries</h4>
                  <a href={`mailto:${company.email}`} className="text-amber-400 text-sm font-semibold hover:underline block mt-0.5">
                    {company.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-100">WhatsApp Instant Connect</h4>
                  <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="text-emerald-400 text-sm font-semibold hover:underline block mt-0.5">
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-100">Office Hours</h4>
                  <p className="text-stone-400 text-sm mt-0.5">Monday – Saturday: 9:30 AM – 6:30 PM (Sunday by appointment)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="p-8 sm:p-12 rounded-3xl bg-stone-950 border border-stone-800 shadow-2xl space-y-6">
            <h3 className="text-2xl font-serif font-bold text-stone-100">Send an Enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
