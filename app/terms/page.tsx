import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { company } from "@/lib/data";

export const metadata = constructMetadata({
  title: "Terms of Service | Pinnacle Living Design",
  description: "Terms and Conditions governing site usage, booking agreements, and project allocations for MAA Estates.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="py-20 bg-stone-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-stone-300">
        <h1 className="text-4xl font-serif font-bold text-stone-100">Terms of Service</h1>
        <p className="text-xs text-amber-400">Last updated: August 2026</p>

        <div className="space-y-6 text-sm leading-relaxed font-light">
          <p>
            Welcome to {company.name}. By accessing our website, booking site visits, or placing expression of interest deposits, you agree to comply with and be bound by the following terms and conditions.
          </p>

          <h2 className="text-xl font-serif font-bold text-stone-100 pt-4">RERA & HMDA Approvals</h2>
          <p>
            All unit dimensions, site plans, and specifications published are derived from approved architectural drawings. Official contracts (Agreement of Sale) executed with buyers supersede any general website literature.
          </p>

          <h2 className="text-xl font-serif font-bold text-stone-100 pt-4">Intellectual Property</h2>
          <p>
            The content, images, 3D renders, and brand marks displayed on this site are the intellectual property of MAA Estates Private Limited and may not be reproduced without prior written permission.
          </p>
        </div>
      </div>
    </div>
  );
}
