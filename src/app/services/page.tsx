import type { Metadata } from "next";
import { PrintPlate } from "@/components/ui/PrintPlate";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/content/services";

export const metadata: Metadata = {
  title: "Printing Services — Offset, Digital, Foil Stamping & Packaging",
  description:
    "Discover LISHARO's in-house printing and finishing services in Bengaluru: commercial offset, digital production, hot foil stamping, embossing, and rigid packaging.",
};

export default function ServicesPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-eyebrow text-muted">SERVICES · BENGALURU STUDIO</p>
          <h1 className="text-section-fluid text-charcoal">
            Precision across every{" "}
            <span className="italic text-burgundy">press and finish.</span>
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            From short-run digital proofs to multi-colour offset runs and custom
            brass-die finishing, every process is managed under one roof.
          </p>
        </div>

        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {SERVICES.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-porcelain/60 px-4 -mx-4 transition-colors"
            >
              <div className="lg:col-span-2 font-mono text-xs text-burgundy">
                <PrintPlate name={["digital-press", "brochures-and-flyers", "foil", "custom-packaging", "books-and-magazines"][idx]} caption={service.code} />
              </div>
              <div className="lg:col-span-4">
                <h2 className="font-serif text-3xl text-charcoal group-hover:text-burgundy transition-colors">
                  {service.name}
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm text-muted leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
              <div className="lg:col-span-2 flex lg:justify-end">
                <span className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-charcoal group-hover:text-burgundy">
                  Details <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
