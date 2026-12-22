"use client";

import Link from "next/link";
import { Trash2, ArrowUpRight, Upload } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatINR, calculateShippingPaise } from "@/lib/pricing";
import { BUSINESS_CONFIG } from "@/config/business";

export default function CartPage() {
  const { items, removeItem, clearCart } = useCartStore();

  const subtotalPaise = items.reduce((sum, item) => sum + item.totalPricePaise, 0);
  const taxPaise = Math.round(subtotalPaise * (BUSINESS_CONFIG.tax.gstRatePercent / 100));
  const shippingPaise = items.length > 0 ? calculateShippingPaise(subtotalPaise, "standard") : 0;
  const grandTotalPaise = subtotalPaise + taxPaise + shippingPaise;

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-6">
          <div>
            <p className="text-eyebrow text-muted">YOUR PRINT BAG</p>
            <h1 className="text-section-fluid text-charcoal">Shopping Cart</h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="font-mono text-xs text-muted hover:text-burgundy underline"
            >
              Clear Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="py-20 text-center bg-porcelain border border-border-subtle space-y-5">
            <p className="font-serif text-3xl text-charcoal">
              Your print bag is currently empty.
            </p>
            <p className="text-sm text-muted max-w-md mx-auto">
              Configure a print product or request a bespoke quotation from our
              Bengaluru studio.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider"
              >
                Explore Products <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-charcoal text-charcoal font-display text-xs uppercase tracking-wider"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-porcelain border border-border-subtle p-6 sm:p-8 flex flex-col sm:flex-row justify-between gap-6"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                      {item.categoryName}
                    </span>
                    <h2 className="font-serif text-2xl text-charcoal">
                      {item.productName}
                    </h2>
                    <div className="font-mono text-xs text-muted space-y-1">
                      <p>
                        Qty: {item.quantity} · {item.configuration.size} ·{" "}
                        {item.configuration.paperGsm} {item.configuration.paperType}
                      </p>
                      <p>
                        Sides: {item.configuration.printingSides} ·{" "}
                        {item.configuration.colorMode}
                      </p>
                      {item.configuration.finishes.length > 0 && (
                        <p>Finishes: {item.configuration.finishes.join(", ")}</p>
                      )}
                      {item.artworkFileName ? (
                        <p className="text-burgundy">
                          Artwork attached: {item.artworkFileName}
                        </p>
                      ) : (
                        <Link
                          href="/upload-artwork"
                          className="inline-flex items-center gap-1 text-charcoal underline"
                        >
                          <Upload className="w-3 h-3" /> Attach artwork now or at checkout
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4">
                    <span className="font-serif text-2xl text-charcoal">
                      {formatINR(item.totalPricePaise)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.productName}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-burgundy"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 bg-porcelain border border-border-subtle p-7 space-y-5">
              <h2 className="font-serif text-2xl text-charcoal border-b border-border-subtle pb-3">
                Order Summary
              </h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="font-mono">{formatINR(subtotalPaise)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">{BUSINESS_CONFIG.tax.label}</dt>
                  <dd className="font-mono">{formatINR(taxPaise)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Estimated Standard Shipping</dt>
                  <dd className="font-mono">
                    {shippingPaise === 0 ? "Free" : formatINR(shippingPaise)}
                  </dd>
                </div>
                <div className="flex justify-between pt-3 border-t border-border-subtle text-base font-medium">
                  <dt>Estimated Total</dt>
                  <dd className="font-serif text-2xl">{formatINR(grandTotalPaise)}</dd>
                </div>
              </dl>
              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider hover:bg-burgundy-hover transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <p className="font-mono text-[10px] text-muted text-center">
                Final totals are verified server-side prior to Razorpay test-mode payment.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
