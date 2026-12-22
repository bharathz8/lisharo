import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy (Draft)",
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <header className="space-y-3 border-b border-border-subtle pb-6">
          <p className="text-eyebrow text-muted">LEGAL DRAFT · SUBJECT TO CLIENT REVIEW</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">Refund & Reprint Policy</h1>
        </header>
        <div className="space-y-6 text-sm sm:text-base text-charcoal/85 leading-relaxed">
          <p>
            Because custom print orders are manufactured to your exact artwork and
            material specifications, cancellations are only possible prior to press
            plate or brass-die setup.
          </p>
          <h2 className="font-serif text-2xl text-charcoal">1. Quality Assurance</h2>
          <p>
            If an order arrives with a verified production defect or transit damage,
            notify our Bengaluru studio within 48 hours of delivery with
            photographs so we can arrange a priority reprint or resolution.
          </p>
        </div>
      </div>
    </div>
  );
}
