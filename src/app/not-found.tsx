import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="bg-ivory min-h-[80vh] flex items-center justify-center px-5 pt-24 pb-20">
      <div className="max-w-xl text-center space-y-6">
        <p className="text-eyebrow text-burgundy">404 · PAGE NOT FOUND</p>
        <h1 className="text-section-fluid text-charcoal">
          Unprinted <span className="italic text-burgundy">sheet.</span>
        </h1>
        <p className="text-base text-muted leading-relaxed">
          The page you requested could not be found. Return to our studio
          catalogue or explore our story.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider"
          >
            Return Home <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-charcoal text-charcoal font-display text-xs uppercase tracking-wider"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </div>
  );
}
