import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsCatalogClient } from "@/components/products/ProductsCatalogClient";

export const metadata: Metadata = {
  title: "Product Catalogue — Luxury Business Cards, Stationery & Packaging",
  description:
    "Explore LISHARO's sample print catalogue: foil-stamped business cards, cotton stationery, rigid packaging, brochures, and bespoke wedding invitations in Bengaluru.",
};

async function ProductsCatalogLoader({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  return <ProductsCatalogClient initialCategory={params.category ?? "all"} />;
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-eyebrow text-muted">
            PRODUCT CATALOGUE · SAMPLE SPECIFICATIONS
          </p>
          <h1 className="text-section-fluid text-charcoal">
            Tactile formats,{" "}
            <span className="italic text-burgundy">built to order.</span>
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Configure dimensions, paper weight, ink sides, and bespoke finishes.
            Sample catalogue and demo pricing are active for preview.
          </p>
        </div>

        <Suspense fallback={<div className="py-12 font-mono text-xs text-muted">Loading catalogue...</div>}>
          <ProductsCatalogLoader searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
