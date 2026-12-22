"use client";

import Link from "next/link";
import { ArrowUpRight, Trash2 } from "lucide-react";
import { PRODUCTS } from "@/content/products";
import { useWishlistStore } from "@/store/wishlistStore";

export default function WishlistPage() {
  const { slugs, toggle, clear } = useWishlistStore();
  const savedProducts = PRODUCTS.filter((p) => slugs.includes(p.slug));

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-6">
          <div>
            <p className="text-eyebrow text-muted">SAVED FORMATS</p>
            <h1 className="text-section-fluid text-charcoal">Wishlist</h1>
          </div>
          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="font-mono text-xs text-muted hover:text-burgundy underline"
            >
              Clear All
            </button>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-20 text-center bg-porcelain border border-border-subtle space-y-4">
            <p className="font-serif text-3xl text-charcoal">
              No saved products yet.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider"
            >
              Explore Catalogue <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {savedProducts.map((product) => (
              <div
                key={product.slug}
                className="bg-porcelain border border-border-subtle p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {product.categoryName}
                  </span>
                  <h2 className="font-serif text-2xl text-charcoal">{product.name}</h2>
                  <p className="text-sm text-muted">{product.shortDescription}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                  <button
                    type="button"
                    onClick={() => toggle(product.slug)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-burgundy"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-charcoal hover:text-burgundy"
                  >
                    Configure <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
