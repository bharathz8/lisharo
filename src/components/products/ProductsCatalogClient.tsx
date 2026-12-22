"use client";

import { useState, useMemo } from "react";
import { PrintPlate } from "@/components/ui/PrintPlate";
import Link from "next/link";
import { Search, Heart, ArrowUpRight } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/content/products";
import { formatINR } from "@/lib/pricing";
import { BRAND } from "@/config/brand";
import { useWishlistStore } from "@/store/wishlistStore";



export function ProductsCatalogClient({
  initialCategory = "all",
}: {
  initialCategory?: string;
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const { slugs: wishlist, toggle } = useWishlistStore();

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (category && category !== "all") {
      list = list.filter((p) => p.categorySlug === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.basePricePaise - b.basePricePaise);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.basePricePaise - a.basePricePaise);
    } else {
      list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return list;
  }, [category, search, sortBy]);

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-border-subtle">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`px-4 py-2 text-xs font-display uppercase tracking-wider border transition-colors ${
              category === "all"
                ? "bg-burgundy text-porcelain border-burgundy"
                : "bg-porcelain text-charcoal border-border-subtle hover:border-charcoal"
            }`}
          >
            All Formats
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCategory(cat.slug)}
              className={`px-4 py-2 text-xs font-display uppercase tracking-wider border transition-colors ${
                category === cat.slug
                  ? "bg-burgundy text-porcelain border-burgundy"
                  : "bg-porcelain text-charcoal border-border-subtle hover:border-charcoal"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search print products..."
              aria-label="Search print products"
              className="pl-10 pr-4 py-2.5 bg-porcelain border border-border-subtle text-sm w-full sm:w-64 focus:outline-none focus:border-burgundy"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
            }
            aria-label="Sort products"
            className="px-4 py-2.5 bg-porcelain border border-border-subtle text-sm"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center bg-porcelain border border-border-subtle space-y-4">
          <p className="font-serif text-3xl text-charcoal">
            No matching print formats found.
          </p>
          <p className="text-sm text-muted">
            Looking for a custom specification? Our Bengaluru studio can quote any
            bespoke print run.
          </p>
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 px-6 py-3 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider"
          >
            Request Custom Quote
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => {
            const isSaved = wishlist.includes(product.slug);
            const showPrice = product.hasApprovedPricing && BRAND.isDemoPricingEnabled;

            return (
              <article
                key={product.slug}
                className="group bg-porcelain border border-border-subtle hover:border-charcoal transition-colors flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/products/${product.slug}`}
                    aria-label={`Preview ${product.name}`}
                  >
                    <PrintPlate name={product.categorySlug} caption={product.badge || product.categoryName} />
                  </Link>
                  <p className="px-6 pt-4 font-mono text-xs text-muted">{product.leadTimeDays}</p>

                  <div className="p-6 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`/products/${product.slug}`}>
                        <h2 className="font-serif text-2xl text-charcoal group-hover:text-burgundy transition-colors">
                          {product.name}
                        </h2>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggle(product.slug)}
                        aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
                        className={`p-1.5 transition-colors ${
                          isSaved ? "text-burgundy" : "text-muted hover:text-charcoal"
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={isSaved ? "currentColor" : "none"}
                        />
                      </button>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                  <div>
                    {showPrice ? (
                      <>
                        <span className="font-mono text-[10px] text-muted uppercase block">
                          Starting From
                        </span>
                        <span className="font-serif text-xl text-charcoal">
                          {formatINR(product.basePricePaise)}
                        </span>
                      </>
                    ) : (
                      <span className="font-mono text-xs text-burgundy uppercase">
                        Custom Quote
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-charcoal text-xs font-display uppercase tracking-wider hover:bg-burgundy hover:text-porcelain hover:border-burgundy transition-colors"
                  >
                    <span>Configure</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
