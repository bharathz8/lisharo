import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/content/home";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-burgundy text-porcelain py-28 sm:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-8">
        <p className="text-eyebrow text-gold">{HOME_CONTENT.finalCta.eyebrow}</p>
        <h2
          id="final-cta-heading"
          className="text-section-fluid text-porcelain max-w-4xl mx-auto"
        >
          <span className="block">{HOME_CONTENT.finalCta.headlineLine1}</span>
          <span className="block italic text-gold">
            {HOME_CONTENT.finalCta.headlineLine2}
          </span>
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href={HOME_CONTENT.finalCta.primaryCta.href}
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-porcelain text-charcoal font-display text-xs uppercase tracking-[0.14em] hover:bg-ivory transition-colors"
          >
            <span>{HOME_CONTENT.finalCta.primaryCta.label}</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
          <Link
            href={HOME_CONTENT.finalCta.secondaryCta.href}
            className="inline-flex items-center gap-2.5 px-8 py-4 border border-porcelain/40 text-porcelain font-display text-xs uppercase tracking-[0.14em] hover:border-porcelain transition-colors"
          >
            <span>{HOME_CONTENT.finalCta.secondaryCta.label}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
