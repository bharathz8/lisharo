import { PrintPlate, guides } from "@/components/ui/PrintPlate";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/content/insights";

export function InsightsSection() {
  const latest = INSIGHTS.slice(0, 3);

  return (
    <section
      aria-labelledby="insights-heading"
      className="bg-ivory py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-eyebrow text-muted mb-3">
              INSIGHTS & PRINTING GUIDES
            </p>
            <h2 id="insights-heading" className="text-section-fluid text-charcoal">
              Notes from the <span className="italic text-burgundy">press.</span>
            </h2>
          </div>
          <Link
            href="/insights"
            className="editorial-link font-display text-xs uppercase tracking-[0.14em] text-charcoal hover:text-burgundy"
          >
            <span>All Printing Guides</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latest.map((article, idx) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group bg-porcelain border border-border-subtle hover:border-charcoal transition-colors flex flex-col justify-between"
            >
              <div>
                <PrintPlate name={guides[idx]} caption={article.category + " · " + article.readTime} />
                <div className="p-6 sm:p-7 space-y-3">
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-burgundy transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-3 flex items-center justify-between font-mono text-[11px] text-charcoal/75">
                <span>Read Guide</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

