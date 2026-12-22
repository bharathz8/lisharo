"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { FAQ_ITEMS } from "@/content/faq";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-porcelain py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-eyebrow text-muted">QUESTIONS</p>
            <h2 id="faq-heading" className="text-section-fluid text-charcoal">
              Common <span className="italic text-burgundy">inquiries.</span>
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Answers on artwork preparation, paper weights, custom quotations,
              and Bengaluru dispatch.
            </p>
            <div className="pt-2">
              <Link
                href="/faq"
                className="editorial-link font-display text-xs uppercase tracking-[0.14em] text-charcoal hover:text-burgundy"
              >
                <span>View All FAQs</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-border-subtle border-y border-border-subtle">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                  >
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase block mb-1">
                        {item.category}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl text-charcoal group-hover:text-burgundy transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <span className="w-8 h-8 shrink-0 border border-border-subtle flex items-center justify-center text-charcoal group-hover:border-charcoal">
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-12 text-sm sm:text-base text-muted leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

