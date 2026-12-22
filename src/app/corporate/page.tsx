import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_CONTENT } from "@/content/home";

export const metadata: Metadata = {
  title: "Corporate & Bulk Printing Solutions",
  description:
    "Enterprise printing, brand-consistent corporate stationery, custom packaging, and repeat ordering from LISHARO Bengaluru.",
};

export default function CorporatePage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="max-w-3xl space-y-5">
          <p className="text-eyebrow text-muted">{HOME_CONTENT.corporate.eyebrow}</p>
          <h1 className="text-section-fluid text-charcoal">
            {HOME_CONTENT.corporate.headlineLine1}{" "}
            <span className="italic text-burgundy">
              {HOME_CONTENT.corporate.headlineLine2}
            </span>
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            {HOME_CONTENT.corporate.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOME_CONTENT.corporate.capabilities.map((cap, idx) => (
            <div
              key={cap.title}
              className="bg-porcelain border border-border-subtle p-8 space-y-3"
            >
              <span className="font-mono text-xs text-gold">0{idx + 1}</span>
              <h2 className="font-serif text-2xl text-charcoal">{cap.title}</h2>
              <p className="text-sm text-muted leading-relaxed">{cap.detail}</p>
            </div>
          ))}
        </div>

        <div className="bg-burgundy text-porcelain p-10 sm:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl">
              Planning an annual contract or bulk launch kit?
            </h2>
            <p className="text-sm text-porcelain/80">
              Share your quantities, brand guidelines, and delivery schedule for a
              structured B2B estimate.
            </p>
          </div>
          <Link
            href="/get-quote?type=corporate"
            className="inline-flex items-center gap-2 px-7 py-4 bg-porcelain text-charcoal font-display text-xs uppercase tracking-wider hover:bg-ivory transition-colors"
          >
            <span>Request Corporate Estimate</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
