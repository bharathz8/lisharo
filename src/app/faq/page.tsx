import type { Metadata } from "next";
import { FAQ_ITEMS } from "@/content/faq";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers on print-ready artwork, paper weights, custom quotations, and Bengaluru delivery at LISHARO.",
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="bg-ivory min-h-screen pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqSection />
    </div>
  );
}
