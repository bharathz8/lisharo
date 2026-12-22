"use client";

import { useState } from "react";
import { CONTACT_CONFIG } from "@/config/contact";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send enquiry");
      }
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Unable to submit");
    }
  };

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-eyebrow text-muted">CONTACT · BENGALURU STUDIO</p>
          <h1 className="text-section-fluid text-charcoal">
            Speak with our <span className="italic text-burgundy">studio.</span>
          </h1>
          <p className="text-base text-muted leading-relaxed">
            Whether you need paper samples, a corporate print consultation, or
            guidance on artwork setup, our team in Bengaluru is ready to assist.
          </p>

          <div className="bg-porcelain border border-border-subtle p-7 space-y-4 text-sm">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted block">
                Studio Address {CONTACT_CONFIG.isPlaceholder && "(Placeholder)"}
              </span>
              <p className="text-charcoal mt-1">{CONTACT_CONFIG.address.line1}</p>
              <p className="text-muted">{CONTACT_CONFIG.address.line2}</p>
              <p className="text-charcoal">
                {CONTACT_CONFIG.address.city}, {CONTACT_CONFIG.address.state}{" "}
                {CONTACT_CONFIG.address.postalCode}
              </p>
            </div>
            <div className="pt-3 border-t border-border-subtle">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted block">
                Email & Phone
              </span>
              <p className="mt-1">{CONTACT_CONFIG.email}</p>
              <p>{CONTACT_CONFIG.phone}</p>
            </div>
            <div className="pt-3 border-t border-border-subtle">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted block">
                Hours
              </span>
              <p className="mt-1">{CONTACT_CONFIG.hours.weekdays}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-porcelain border border-border-subtle p-8 sm:p-12">
          <h2 className="font-serif text-3xl text-charcoal mb-6">Send an Enquiry</h2>
          {status === "success" ? (
            <div className="p-6 bg-ivory border border-burgundy text-charcoal space-y-2">
              <p className="font-serif text-2xl text-burgundy">Enquiry received.</p>
              <p className="text-sm text-muted">
                Thank you for writing to LISHARO. Our Bengaluru studio team will
                respond shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-eyebrow text-muted block mb-1.5">Name *</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-eyebrow text-muted block mb-1.5">Phone / WhatsApp</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
                <div>
                  <label className="text-eyebrow text-muted block mb-1.5">Subject *</label>
                  <input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-eyebrow text-muted block mb-1.5">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-ivory border border-border-subtle text-sm"
                />
              </div>
              {status === "error" && (
                <p className="text-xs font-mono text-burgundy">{errorMsg}</p>
              )}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="px-8 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-[0.14em] hover:bg-burgundy-hover transition-colors disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Submit Enquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
