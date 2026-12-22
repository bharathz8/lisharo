"use client";

import { useState } from "react";

export default function GetQuotePage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [productType, setProductType] = useState("Custom Packaging / Rigid Box");
  const [quantity, setQuantity] = useState("250");
  const [dimensions, setDimensions] = useState("");
  const [finishes, setFinishes] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [quoteRef, setQuoteRef] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          productType,
          quantity: Number(quantity) || 100,
          dimensions,
          finishes,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit quote");
      setQuoteRef(data.quoteNumber);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="space-y-4">
          <p className="text-eyebrow text-muted">BESPOKE & BULK ESTIMATION</p>
          <h1 className="text-section-fluid text-charcoal">
            Request a <span className="italic text-burgundy">custom quote.</span>
          </h1>
          <p className="text-base text-muted max-w-2xl leading-relaxed">
            Share your dimensions, paper preferences, quantity, and finishing
            requirements. Our Bengaluru production estimators will prepare a
            detailed breakdown.
          </p>
        </div>

        {status === "success" ? (
          <div className="bg-porcelain border border-burgundy p-10 space-y-3">
            <p className="font-mono text-xs text-burgundy">QUOTE REFERENCE: {quoteRef}</p>
            <h2 className="font-serif text-3xl text-charcoal">
              Quotation request submitted.
            </h2>
            <p className="text-sm text-muted">
              Our team is reviewing your specifications and will respond with pricing,
              paper recommendations, and production timelines.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-porcelain border border-border-subtle p-8 sm:p-12 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-eyebrow text-muted block mb-1.5">Full Name *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                />
              </div>
              <div>
                <label className="text-eyebrow text-muted block mb-1.5">Company / Studio</label>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                />
              </div>
              <div>
                <label className="text-eyebrow text-muted block mb-1.5">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                />
              </div>
              <div>
                <label className="text-eyebrow text-muted block mb-1.5">Phone / WhatsApp *</label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="text-eyebrow text-muted block mb-1.5">Product / Service *</label>
                <input
                  required
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                />
              </div>
              <div>
                <label className="text-eyebrow text-muted block mb-1.5">Estimated Quantity *</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                />
              </div>
              <div>
                <label className="text-eyebrow text-muted block mb-1.5">Dimensions (mm)</label>
                <input
                  placeholder="e.g. 220 × 160 × 70 mm"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-eyebrow text-muted block mb-1.5">
                Preferred Paper & Finishes
              </label>
              <input
                placeholder="e.g. 600 GSM Cotton, Champagne Gold Foil, Blind Deboss"
                value={finishes}
                onChange={(e) => setFinishes(e.target.value)}
                className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
              />
            </div>

            <div>
              <label className="text-eyebrow text-muted block mb-1.5">
                Project Notes & Timeline
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
              />
            </div>

            {status === "error" && (
              <p className="font-mono text-xs text-burgundy">
                Please check your details and try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="px-8 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-[0.14em] hover:bg-burgundy-hover transition-colors disabled:opacity-60"
            >
              {status === "submitting" ? "Submitting..." : "Submit Quote Request"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
