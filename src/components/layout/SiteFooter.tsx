"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { BRAND } from "@/config/brand";
import { CONTACT_CONFIG } from "@/config/contact";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { BrandWordmark } from "@/components/ui/BrandWordmark";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-porcelain border-t border-border-subtle text-charcoal">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-12">
        {/* Top Row: Editorial Statement + Back to Top */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-border-subtle">
          <div className="max-w-xl">
            <p className="text-eyebrow text-muted mb-3">
              {BRAND.region}
            </p>
            <p className="font-serif text-2xl sm:text-3xl leading-snug text-charcoal">
              Precision printing, tactile paper craft, and bespoke production for
              brands and individuals who value what lasts.
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="self-start md:self-auto inline-flex items-center gap-2.5 px-5 py-3 border border-border-subtle hover:border-charcoal text-xs font-display uppercase tracking-[0.14em] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Middle Row: 5-Column Directory + Contact */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10 py-14 border-b border-border-subtle">
          <div>
            <h2 className="text-eyebrow text-muted mb-4">Products</h2>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.products.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-charcoal/85 hover:text-burgundy transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow text-muted mb-4">Services</h2>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-charcoal/85 hover:text-burgundy transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow text-muted mb-4">Company</h2>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-charcoal/85 hover:text-burgundy transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow text-muted mb-4">Support</h2>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.support.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-charcoal/85 hover:text-burgundy transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow text-muted mb-4">Policies</h2>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.policies.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-charcoal/85 hover:text-burgundy transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-eyebrow text-muted mb-4">Studio</h2>
            <address className="not-italic text-sm text-charcoal/85 space-y-2">
              <p>{CONTACT_CONFIG.address.line1}</p>
              <p className="text-muted text-xs">{CONTACT_CONFIG.address.line2}</p>
              <p>
                {CONTACT_CONFIG.address.city}, {CONTACT_CONFIG.address.state}
              </p>
              <p className="pt-2">
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="hover:text-burgundy transition-colors underline underline-offset-4 decoration-border-subtle"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${CONTACT_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="hover:text-burgundy transition-colors"
                >
                  {CONTACT_CONFIG.phone}
                </a>
              </p>
            </address>
            <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border-subtle">
              {CONTACT_CONFIG.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-xs uppercase tracking-wider text-charcoal/80 hover:text-burgundy transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Large Editorial Wordmark */}
        <div className="py-10 sm:py-14 flex flex-col items-center justify-center overflow-hidden">
          <BrandWordmark size="footer" />
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted font-mono">
          <p>
            © 2026 {BRAND.legalName}. Bengaluru, India.
          </p>
          <p>Sample business details configured for development preview.</p>
        </div>
      </div>
    </footer>
  );
}
