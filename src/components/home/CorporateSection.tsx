import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/content/home";

export function CorporateSection() {
  return (
    <section
      aria-labelledby="corporate-heading"
      className="bg-ivory py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-eyebrow text-muted">
              {HOME_CONTENT.corporate.eyebrow}
            </p>
            <h2 id="corporate-heading" className="text-section-fluid text-charcoal">
              <span className="block">{HOME_CONTENT.corporate.headlineLine1}</span>
              <span className="block italic text-burgundy">
                {HOME_CONTENT.corporate.headlineLine2}
              </span>
            </h2>
            <p className="text-base text-muted leading-relaxed max-w-md">
              {HOME_CONTENT.corporate.description}
            </p>
            <div className="pt-2">
              <Link
                href={HOME_CONTENT.corporate.ctaHref}
                className="inline-flex items-center gap-3 px-7 py-4 bg-charcoal text-porcelain font-display text-xs uppercase tracking-[0.14em] hover:bg-burgundy transition-colors"
              >
                <span>{HOME_CONTENT.corporate.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-border-subtle border border-border-subtle">
            {HOME_CONTENT.corporate.capabilities.map((cap, idx) => (
              <div key={cap.title} className="bg-porcelain p-7 sm:p-8 space-y-3">
                <span className="font-mono text-[11px] tracking-[0.18em] text-gold block">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl text-charcoal">{cap.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
