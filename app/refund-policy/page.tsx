import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { company } from "@/lib/data";

export const metadata = constructMetadata({
  title: "Refund & Cancellation Policy | Pinnacle Living Design",
  description: "Transparent refund and cancellation terms for booking advances and plot reservations at MAA Estates.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="py-20 bg-stone-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-stone-300">
        <h1 className="text-4xl font-serif font-bold text-stone-100">Refund & Cancellation Policy</h1>
        <p className="text-xs text-amber-400">Last updated: August 2026</p>

        <div className="space-y-6 text-sm leading-relaxed font-light">
          <p>
            At {company.name}, we believe in complete transaction clarity. If a buyer decides to cancel a plot or apartment reservation prior to executing the formal Agreement of Sale, the following terms apply:
          </p>

          <h2 className="text-xl font-serif font-bold text-stone-100 pt-4">Expression of Interest (EOI) Refund</h2>
          <p>
            Advance booking token amounts paid during pre-launch or site consultation stages are 100% refundable within 15 days of payment if title documents do not meet legal satisfaction.
          </p>

          <h2 className="text-xl font-serif font-bold text-stone-100 pt-4">Processing Time</h2>
          <p>
            Approved refund requests are credited back to the original bank account within 7 working days via electronic transfer.
          </p>
        </div>
      </div>
    </div>
  );
}
