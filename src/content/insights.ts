/**
 * LISHARO Insights & Printing Guides (Sample Editorial Articles)
 * Replace or expand with studio-authored technical guides.
 */

export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  sections: Array<{ heading: string; body: string }>;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "understanding-paper-gsm-and-cotton-stocks",
    category: "Materials",
    title: "Understanding Paper GSM, Bulk, and Cotton Fibre",
    excerpt:
      "Why two 350 GSM sheets can feel completely different in the hand—and how to choose the right stock for business cards, stationery, and books.",
    readTime: "4 min read",
    publishedAt: "2026-11-12",
    sections: [
      {
        heading: "GSM measures weight, not stiffness",
        body: "Grams per square metre (GSM) tells you how much a single square metre of paper weighs. However, caliper (thickness) and fibre composition determine rigidity. A 300 GSM 100% cotton sheet feels noticeably thicker and softer than a dense 300 GSM coated art card.",
      },
      {
        heading: "Choosing for tactile finishes",
        body: "If your design relies on deep letterpress debossing or multi-level embossing, look for 400 GSM to 600 GSM uncoated cotton or duplexed boards. Softer long-fibre sheets accept brass die impressions cleanly without cracking.",
      },
    ],
  },
  {
    slug: "preparing-print-ready-artwork-bleed-and-cmyk",
    category: "Pre-Press Guide",
    title: "Preparing Print-Ready Artwork: Bleed, Safe Margins, and Foil Masks",
    excerpt:
      "A practical checklist for designers exporting PDF/X-1a files with 3mm bleed, 300 DPI imagery, and separate vector spot layers for foil or UV.",
    readTime: "5 min read",
    publishedAt: "2026-11-28",
    sections: [
      {
        heading: "Why 3mm bleed is non-negotiable",
        body: "Guillotine blades trim stacked sheets with microscopic mechanical tolerances. Extending background colours and photography 3mm past the trim line guarantees clean edge-to-edge printing without white slivers.",
      },
      {
        heading: "Separating foil and Spot UV plates",
        body: "Always supply foil stamping, embossing, and Spot UV artwork on a dedicated vector layer in 100% K (black) or a named spot swatch—never flattened into the CMYK artwork.",
      },
    ],
  },
  {
    slug: "offset-vs-digital-printing-choosing-the-right-press",
    category: "Production",
    title: "Offset vs. Digital Printing: Choosing the Right Press for Your Run",
    excerpt:
      "Comparing plate setup, Pantone spot inks, unit economics, and turnaround times for commercial and boutique print runs.",
    readTime: "4 min read",
    publishedAt: "2026-12-08",
    sections: [
      {
        heading: "When offset lithography wins",
        body: "For quantities above 500 units, solid Pantone brand colours, or large areas of uniform ink coverage on uncoated paper, sheet-fed offset delivers unmatched smoothness and lower per-unit cost.",
      },
      {
        heading: "When precision digital excels",
        body: "For short runs, rapid proofs, personalised event invitations, and variable numbering, digital production eliminates plate setup and delivers crisp results in days.",
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
