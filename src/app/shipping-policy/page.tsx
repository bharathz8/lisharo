import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "Shipping Policy (Draft)",
};

export default function ShippingPolicyPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <header className="space-y-3 border-b border-border-subtle pb-6">
          <p className="text-eyebrow text-muted">LEGAL DRAFT · SUBJECT TO CLIENT REVIEW</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">Shipping Policy</h1>
        </header>
        <div className="space-y-6 text-sm sm:text-base text-charcoal/85 leading-relaxed">
          <p>
            All LISHARO orders are produced and dispatched from our facility in
            Bengaluru, Karnataka, India.
          </p>
          <h2 className="font-serif text-2xl text-charcoal">1. Production & Dispatch</h2>
          <p>
            Standard production requires {BUSINESS_CONFIG.production.standardLeadTimeDays}{" "}
            following final artwork approval. {BUSINESS_CONFIG.shipping.bengaluruSameDayNote}
          </p>
          <h2 className="font-serif text-2xl text-charcoal">2. Packaging Care</h2>
          <p>
            Finished stationery, cards, and rigid boxes are moisture-wrapped and
            corner-protected prior to courier dispatch across India.
          </p>
        </div>
      </div>
    </div>
  );
}
