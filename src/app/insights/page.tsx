import type { Metadata } from "next";
import { PrintPlate, guides } from "@/components/ui/PrintPlate";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights & Printing Guides",
  description:
    "Technical printing guides from LISHARO Bengaluru covering paper GSM, bleed preparation, foil separations, and offset vs. digital production.",
};

export default function InsightsPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-eyebrow text-muted">INSIGHTS & GUIDES</p>
          <h1 className="text-section-fluid text-charcoal">
            Notes from the <span className="italic text-burgundy">press floor.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSIGHTS.map((article, idx) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group bg-porcelain border border-border-subtle hover:border-charcoal p-7 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-3">
                <PrintPlate name={guides[idx]} />
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="font-serif text-2xl text-charcoal group-hover:text-burgundy transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed">{article.excerpt}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-charcoal">
                Read Article <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
