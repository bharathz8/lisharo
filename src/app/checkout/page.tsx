"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowUpRight } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatINR, calculateShippingPaise } from "@/lib/pricing";
import { BUSINESS_CONFIG } from "@/config/business";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [city, setCity] = useState("Bengaluru");
  const [state, setState] = useState("Karnataka");
  const [postalCode, setPostalCode] = useState("");
  const [gstin, setGstin] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [artworkConfirmed, setArtworkConfirmed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const subtotalPaise = items.reduce((sum, i) => sum + i.totalPricePaise, 0);
  const taxPaise = Math.round(subtotalPaise * (BUSINESS_CONFIG.tax.gstRatePercent / 100));
  const shippingPaise = calculateShippingPaise(subtotalPaise, shippingMethod);
  const totalPaise = subtotalPaise + taxPaise + shippingPaise;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey: `chk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          customer: { fullName, email, phone, gstin },
          shippingAddress: { addressLine1, city, state, postalCode },
          shippingMethod,
          artworkConfirmed,
          items,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Checkout validation failed");
      }
      clearCart();
      router.push(`/order-success?order=${encodeURIComponent(data.orderNumber)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to place order");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-ivory min-h-screen pt-32 pb-24 px-5 text-center space-y-4">
        <h1 className="font-serif text-4xl text-charcoal">Your cart is empty</h1>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider"
        >
          Browse Print Products <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-10 pb-6 border-b border-border-subtle">
          <p className="text-eyebrow text-muted">CHECKOUT · TEST MODE ENABLED</p>
          <h1 className="text-section-fluid text-charcoal">Complete Your Order</h1>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-porcelain border border-border-subtle p-7 space-y-5">
              <h2 className="font-serif text-2xl text-charcoal">1. Contact & Billing</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-eyebrow text-muted block mb-1">Full Name *</label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
                <div>
                  <label className="text-eyebrow text-muted block mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
                <div>
                  <label className="text-eyebrow text-muted block mb-1">Phone *</label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
                <div>
                  <label className="text-eyebrow text-muted block mb-1">Company GSTIN (Optional)</label>
                  <input
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="bg-porcelain border border-border-subtle p-7 space-y-5">
              <h2 className="font-serif text-2xl text-charcoal">2. Delivery Address</h2>
              <div>
                <label className="text-eyebrow text-muted block mb-1">Street Address *</label>
                <input
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-eyebrow text-muted block mb-1">City *</label>
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
                <div>
                  <label className="text-eyebrow text-muted block mb-1">State *</label>
                  <input
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
                <div>
                  <label className="text-eyebrow text-muted block mb-1">PIN Code *</label>
                  <input
                    required
                    pattern="[0-9]{6}"
                    title="Enter 6-digit Indian PIN code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="bg-porcelain border border-border-subtle p-7 space-y-4">
              <h2 className="font-serif text-2xl text-charcoal">3. Shipping Method</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`p-4 border cursor-pointer ${shippingMethod === "standard" ? "border-burgundy bg-ivory" : "border-border-subtle"}`}>
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "standard"}
                    onChange={() => setShippingMethod("standard")}
                    className="mr-2"
                  />
                  <span className="font-display text-sm">Standard Courier</span>
                  <span className="block font-mono text-xs text-muted mt-1">
                    {subtotalPaise >= BUSINESS_CONFIG.shipping.freeShippingThresholdPaise
                      ? "Free above ₹5,000"
                      : formatINR(BUSINESS_CONFIG.shipping.standardRatePaise)}
                  </span>
                </label>
                <label className={`p-4 border cursor-pointer ${shippingMethod === "express" ? "border-burgundy bg-ivory" : "border-border-subtle"}`}>
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "express"}
                    onChange={() => setShippingMethod("express")}
                    className="mr-2"
                  />
                  <span className="font-display text-sm">Express Dispatch</span>
                  <span className="block font-mono text-xs text-muted mt-1">
                    {formatINR(BUSINESS_CONFIG.shipping.expressRatePaise)} · Priority Bengaluru/Air
                  </span>
                </label>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5 bg-porcelain border border-border-subtle p-7 space-y-6 h-fit">
            <h2 className="font-serif text-2xl text-charcoal border-b border-border-subtle pb-3">
              Order & Razorpay Test Payment
            </h2>
            <div className="space-y-3 text-sm">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between gap-4">
                  <span>
                    {item.productName} × {item.quantity}
                  </span>
                  <span className="font-mono">{formatINR(item.totalPricePaise)}</span>
                </div>
              ))}
            </div>

            <dl className="space-y-2.5 text-sm pt-4 border-t border-border-subtle">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-mono">{formatINR(subtotalPaise)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{BUSINESS_CONFIG.tax.label}</dt>
                <dd className="font-mono">{formatINR(taxPaise)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Shipping</dt>
                <dd className="font-mono">{shippingPaise === 0 ? "Free" : formatINR(shippingPaise)}</dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-border-subtle font-medium text-base">
                <dt>Total Payable</dt>
                <dd className="font-serif text-2xl">{formatINR(totalPaise)}</dd>
              </div>
            </dl>

            <label className="flex items-start gap-2.5 text-xs text-muted">
              <input
                type="checkbox"
                required
                checked={artworkConfirmed}
                onChange={(e) => setArtworkConfirmed(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                I confirm my print specifications and understand that LISHARO performs a
                pre-press artwork check before production begins.
              </span>
            </label>

            {error && <p className="font-mono text-xs text-burgundy">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider hover:bg-burgundy-hover transition-colors disabled:opacity-60"
            >
              <Lock className="w-4 h-4" />
              <span>
                {submitting
                  ? "Verifying & Creating Order..."
                  : "Confirm Order (Razorpay Test Mode)"}
              </span>
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
