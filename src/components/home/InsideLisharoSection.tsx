import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MACHINERY_CONTENT } from "@/content/machinery";

export function InsideLisharoSection() {

  return (
    <section
      aria-labelledby="inside-lisharo-heading"
      className="bg-porcelain py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 press-plate" data-lazy-print="" />
          {/* Right: Manufacturing Capabilities */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-eyebrow text-muted">{MACHINERY_CONTENT.eyebrow}</p>
            <h2
              id="inside-lisharo-heading"
              className="text-section-fluid text-charcoal"
            >
              {MACHINERY_CONTENT.headline}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {MACHINERY_CONTENT.intro}
            </p>

            <ul className="space-y-3 pt-2 border-t border-border-subtle">
              {MACHINERY_CONTENT.units.map((unit) => (
                <li
                  key={unit.id}
                  className="flex items-baseline justify-between gap-4 py-2 border-b border-border-subtle/60"
                >
                  <span className="font-display text-sm font-medium text-charcoal">
                    {unit.name}
                  </span>
                  <span className="font-mono text-[11px] text-muted shrink-0">
                    {unit.category}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/infrastructure"
                className="editorial-link font-display text-xs uppercase tracking-[0.14em] text-charcoal hover:text-burgundy"
              >
                <span>Explore Our Infrastructure</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
