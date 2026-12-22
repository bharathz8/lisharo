import type { Metadata } from "next";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "Terms & Conditions (Draft)",
};

export default function TermsPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <header className="space-y-3 border-b border-border-subtle pb-6">
          <p className="text-eyebrow text-muted">LEGAL DRAFT · SUBJECT TO CLIENT REVIEW</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">Terms & Conditions</h1>
        </header>
        <div className="space-y-6 text-sm sm:text-base text-charcoal/85 leading-relaxed">
          <p>
            These draft terms govern online orders and bespoke print commissions
            placed with {BRAND.legalName}, Bengaluru, Karnataka, India.
          </p>
          <h2 className="font-serif text-2xl text-charcoal">1. Artwork & Proofs</h2>
          <p>
            Clients confirm ownership or licensing rights for all uploaded artwork.
            Production commences only after pre-press verification and, where
            applicable, customer proof approval.
          </p>
          <h2 className="font-serif text-2xl text-charcoal">2. Colour & Material Tolerances</h2>
          <p>
            Subtle tonal variations between backlit RGB screens and physical CMYK
            or Pantone inks on uncoated cotton and textured papers are inherent to
            physical print production.
          </p>
        </div>
      </div>
    </div>
  );
}
