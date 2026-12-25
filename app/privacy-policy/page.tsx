import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { company } from "@/lib/data";

export const metadata = constructMetadata({
  title: "Privacy Policy | Pinnacle Living Design",
  description: "Privacy Policy detailing data collection, processing, and buyer confidentiality standards for MAA Estates.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="py-20 bg-stone-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-stone-300">
        <h1 className="text-4xl font-serif font-bold text-stone-100">Privacy Policy</h1>
        <p className="text-xs text-amber-400">Last updated: August 2026</p>

        <div className="space-y-6 text-sm leading-relaxed font-light">
          <p>
            At {company.name}, accessible from {company.url}, one of our main priorities is the privacy of our visitors and prospective homeowners. This Privacy Policy document contains types of information that is collected and recorded by us and how we use it.
          </p>

          <h2 className="text-xl font-serif font-bold text-stone-100 pt-4">Information We Collect</h2>
          <p>
            When you submit an enquiry, request a site visit, or register for pre-launch allocations, we collect your name, phone number, email address, and project preferences. We use this information solely to facilitate site visits, share legal title documents, and manage booking allocations.
          </p>

          <h2 className="text-xl font-serif font-bold text-stone-100 pt-4">Data Security & Non-Disclosure</h2>
          <p>
            We enforce strict data access controls. Your contact details will never be sold, rented, or shared with third-party telemarketers. We share information only with financial banking partners when you explicitly request loan processing assistance.
          </p>

          <h2 className="text-xl font-serif font-bold text-stone-100 pt-4">Contact Us</h2>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at {company.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
