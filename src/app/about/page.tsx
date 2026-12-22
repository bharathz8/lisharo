import type { Metadata } from "next";
import { PrintPlate } from "@/components/ui/PrintPlate";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "About LISHARO — Bengaluru Print Studio",
  description:
    "Learn about LISHARO, a Bengaluru-based printing, packaging, and tactile print production studio.",
};

export default function AboutPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="max-w-3xl space-y-5">
          <p className="text-eyebrow text-muted">ABOUT {BRAND.name}</p>
          <h1 className="text-section-fluid text-charcoal">
            Where physical craft meets{" "}
            <span className="italic text-burgundy">production discipline.</span>
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            Based in Bengaluru, Karnataka, {BRAND.name} partners with founders,
            design studios, corporate teams, and individual clients to transform
            digital artwork into enduring printed objects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-porcelain border border-border-subtle p-8 space-y-3">
            <PrintPlate name="digital-press" />
            <span className="block pt-4 font-mono text-xs text-burgundy">01 · IN-HOUSE PRESS</span>
            <h2 className="font-serif text-2xl text-charcoal">
              Direct Production Control
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              By operating our own printing and finishing equipment, we oversee
              paper grain, ink calibration, and die pressure firsthand.
            </p>
          </div>
          <div className="bg-porcelain border border-border-subtle p-8 space-y-3">
            <PrintPlate name="papermaking" />
            <span className="block pt-4 font-mono text-xs text-burgundy">02 · MATERIALS</span>
            <h2 className="font-serif text-2xl text-charcoal">
              Archival & Specialty Stocks
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              We curate uncoated cottons, laid papers, dyed boards, and brass-die
              metallic foils selected for longevity and touch.
            </p>
          </div>
          <div className="bg-porcelain border border-border-subtle p-8 space-y-3">
            <PrintPlate name="corporate-gifting" />
            <span className="block pt-4 font-mono text-xs text-burgundy">03 · B2B & B2C</span>
            <h2 className="font-serif text-2xl text-charcoal">
              Bespoke & Commercial Scale
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Whether a 100-piece invitation suite or a multi-thousand corporate
              kit, every order receives manual pre-press verification.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/our-story"
            className="inline-flex items-center gap-2 px-7 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider hover:bg-burgundy-hover transition-colors"
          >
            <span>Read Our Story</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/infrastructure"
            className="inline-flex items-center gap-2 px-7 py-4 border border-charcoal text-charcoal font-display text-xs uppercase tracking-wider hover:bg-charcoal hover:text-porcelain transition-colors"
          >
            <span>Explore Machinery</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
