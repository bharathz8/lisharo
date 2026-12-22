import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MACHINERY_CONTENT } from "@/content/machinery";

export const metadata: Metadata = {
  title: "Infrastructure & Printing Machinery",
  description:
    "Explore LISHARO's in-house offset, digital, hot foil stamping, and bindery production infrastructure in Bengaluru.",
};

export default function InfrastructurePage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-eyebrow text-muted">{MACHINERY_CONTENT.eyebrow}</p>
          <h1 className="text-section-fluid text-charcoal">
            {MACHINERY_CONTENT.headline}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            {MACHINERY_CONTENT.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MACHINERY_CONTENT.units.map((unit, idx) => (
            <div
              key={unit.id}
              className="bg-porcelain border border-border-subtle p-8 sm:p-10 space-y-5"
            >
              <div className="flex items-center justify-between font-mono text-xs text-muted">
                <span className="text-burgundy">0{idx + 1} · {unit.category}</span>
                {unit.isPlaceholder && <span>Sample Spec</span>}
              </div>
              <h2 className="font-serif text-3xl text-charcoal">{unit.name}</h2>
              <p className="font-display text-xs uppercase tracking-wider text-muted">
                {unit.role}
              </p>
              <ul className="space-y-2.5 pt-4 border-t border-border-subtle text-sm text-charcoal/85">
                {unit.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-charcoal text-porcelain p-10 sm:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif text-3xl text-porcelain">
              Schedule a press check or studio consultation.
            </h2>
            <p className="text-sm text-porcelain/75">
              For critical colour runs, our Bengaluru production floor welcomes
              scheduled designer press checks.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider hover:bg-burgundy-hover transition-colors"
          >
            <span>Book Studio Visit</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
