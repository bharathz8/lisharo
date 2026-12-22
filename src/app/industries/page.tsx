import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries We Serve — Retail, Hospitality, Architecture & Corporate",
  description:
    "Tailored printing and packaging solutions for luxury retail, hospitality, architecture studios, and corporate enterprises in Bengaluru.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-eyebrow text-muted">INDUSTRIES SERVED</p>
          <h1 className="text-section-fluid text-charcoal">
            Built for discerning{" "}
            <span className="italic text-burgundy">sectors.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INDUSTRIES.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group bg-porcelain border border-border-subtle hover:border-charcoal p-8 sm:p-10 space-y-4 transition-colors"
            >
              <span className="text-eyebrow text-muted block">{ind.eyebrow}</span>
              <h2 className="font-serif text-3xl text-charcoal group-hover:text-burgundy transition-colors">
                {ind.name}
              </h2>
              <p className="text-sm text-muted leading-relaxed">{ind.description}</p>
              <span className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-charcoal pt-2">
                Explore Solutions <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
