"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { TESTIMONIALS } from "@/content/testimonials";

/**
 * Sections 10 & 11: Client Showcase & Testimonials.
 * Strictly renders ONLY when verified, approved client logos or testimonials exist.
 * Hidden cleanly when empty so no fabricated social proof is ever shown.
 */
export function ClientAndTestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const hasClients = BUSINESS_CONFIG.approvedClients.length > 0;
  const hasTestimonials = TESTIMONIALS.length > 0;

  if (!hasClients && !hasTestimonials) {
    return null;
  }

  return (
    <section className="bg-ivory py-24 sm:py-32 border-t border-border-subtle">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-24">
        {hasClients && (
          <div>
            <p className="text-eyebrow text-muted mb-8 text-center">
              TRUSTED BY STUDIOS & ENTERPRISES
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
              {BUSINESS_CONFIG.approvedClients.map((client) => (
                <div
                  key={client.id}
                  className="flex items-center justify-center p-4 border border-border-subtle bg-porcelain"
                >
                  <span className="font-display text-sm tracking-widest uppercase text-charcoal">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {hasTestimonials && (
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <p className="text-eyebrow text-muted">CLIENT PERSPECTIVES</p>
            <blockquote className="font-serif text-3xl sm:text-4xl text-charcoal leading-snug">
              &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
            </blockquote>
            <div className="font-mono text-xs text-muted uppercase tracking-widest">
              {TESTIMONIALS[activeTestimonial].authorName} —{" "}
              {TESTIMONIALS[activeTestimonial].authorRole},{" "}
              {TESTIMONIALS[activeTestimonial].company}
            </div>
            {TESTIMONIALS.length > 1 && (
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  className="w-10 h-10 border border-border-subtle flex items-center justify-center hover:border-charcoal"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="w-10 h-10 border border-border-subtle flex items-center justify-center hover:border-charcoal"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
