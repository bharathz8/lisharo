import { PrintPlate } from "@/components/ui/PrintPlate";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/content/products";



export function ProductCollectionSection() {
  return (
    <section
      aria-labelledby="product-collection-heading"
      className="bg-ivory py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <p className="text-eyebrow text-muted mb-3">
              PRODUCT COLLECTION
            </p>
            <h2
              id="product-collection-heading"
              className="text-section-fluid text-charcoal"
            >
              Crafted for every <span className="italic text-burgundy">format.</span>
            </h2>
          </div>
          <Link
            href="/products"
            className="editorial-link font-display text-xs uppercase tracking-[0.14em] text-charcoal hover:text-burgundy"
          >
            <span>View Full Catalogue</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="group block"
              >
                <PrintPlate name={category.slug} caption={category.sampleTag} />
                {/* Editorial Caption */}
                <div className="py-5">
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-burgundy transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
