/**
 * LISHARO Frequently Asked Questions
 * Genuine shopping, artwork, and production questions.
 */

export interface FaqItem {
  id: string;
  category: "Ordering" | "Artwork" | "Production" | "Shipping";
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "artwork-formats",
    category: "Artwork",
    question: "Which file formats do you accept for print-ready artwork?",
    answer:
      "We accept press-ready PDF (preferred, PDF/X-1a or PDF/X-4), Adobe Illustrator (.AI), Photoshop (.PSD), CorelDRAW (.CDR), TIFF, PNG, and high-resolution JPEG files. Please ensure 300 DPI resolution at 100% print scale and 3mm bleed on all edges.",
  },
  {
    id: "pre-press-review",
    category: "Artwork",
    question: "Do you check my artwork before printing?",
    answer:
      "Yes. Every order goes through a manual pre-press review in our Bengaluru studio. We verify bleed, safe margins, resolution, and foil/emboss vector separations before sending anything to press.",
  },
  {
    id: "custom-quotes",
    category: "Ordering",
    question: "When should I request a custom quote instead of ordering online?",
    answer:
      "Request a custom quote for rigid packaging with custom dimensions, multi-item corporate kits, bulk offset runs, Pantone spot-colour matching, or custom die shapes not listed in our standard configurator.",
  },
  {
    id: "turnaround-time",
    category: "Production",
    question: "What are your standard production timelines?",
    answer:
      "Standard digital and stationery orders ship within 4–6 business days after artwork approval. Foil stamping, embossing, Smyth-sewn books, and rigid packaging typically require 7–14 business days.",
  },
  {
    id: "bengaluru-delivery",
    category: "Shipping",
    question: "Do you deliver outside Bengaluru?",
    answer:
      "Yes. While our studio and production floor are based in Bengaluru, Karnataka, we ship insured print orders across India via trusted courier partners, with dedicated studio dispatch available within Bengaluru.",
  },
  {
    id: "samples",
    category: "Ordering",
    question: "Can we inspect paper and foil samples before a bulk order?",
    answer:
      "Yes. Corporate and bespoke clients can request a curated paper and finish sample pack or schedule a studio visit in Bengaluru through our Contact or Corporate pages.",
  },
];

