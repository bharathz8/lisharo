/**
 * LISHARO Industries Served (Sample Data)
 * Replace or expand based on verified client sectors.
 */

export interface IndustryPageData {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  description: string;
  recommendedProducts: string[];
  recommendedFinishes: string[];
}

export const INDUSTRIES: IndustryPageData[] = [
  {
    slug: "luxury-retail-and-fashion",
    name: "Luxury Retail & Fashion",
    eyebrow: "INDUSTRY — RETAIL & ATELIER",
    headline: "Packaging and lookbooks worthy of the garment.",
    description:
      "Swing tags, rigid garment boxes, tissue wraps, and seasonal lookbooks produced with colour-accurate Pantone matching and tactile cotton stocks.",
    recommendedProducts: ["Rigid Magnetic Presentation Box", "Editorial Lookbook Brochures", "Signature Foil Business Cards"],
    recommendedFinishes: ["Champagne Gold Foil", "Blind Debossing", "Soft-Touch Matte"],
  },
  {
    slug: "hospitality-and-fine-dining",
    name: "Hospitality & Fine Dining",
    eyebrow: "INDUSTRY — HOSPITALITY",
    headline: "Menus, keycards, and table collateral built to be held.",
    description:
      "Durable yet refined tasting menus, wine lists, coaster boards, and room stationery tailored for hotels, bars, and dining rooms.",
    recommendedProducts: ["Editorial Lookbook Brochures", "Executive Cotton Letterheads"],
    recommendedFinishes: ["Textured Paper", "Spot UV", "Foil Stamping"],
  },
  {
    slug: "architecture-and-design-studios",
    name: "Architecture & Design Studios",
    eyebrow: "INDUSTRY — DESIGN & ARCHITECTURE",
    headline: "Monographs and material portfolios with true tonal depth.",
    description:
      "Lay-flat Smyth-sewn project books, presentation folders, and studio visiting cards crafted for architects, interior studios, and galleries.",
    recommendedProducts: ["Smyth-Sewn Editorial Monograph", "Signature Foil Business Cards"],
    recommendedFinishes: ["Uncoated Cotton", "Blind Debossing", "Matte Finish"],
  },
  {
    slug: "corporate-and-technology",
    name: "Corporate & Technology",
    eyebrow: "INDUSTRY — ENTERPRISE",
    headline: "Scalable brand collateral with zero colour drift.",
    description:
      "Onboarding welcome kits, executive stationery, annual reports, and event collateral for Bengaluru's technology and enterprise teams.",
    recommendedProducts: ["Executive Cotton Letterheads", "Monogrammed Corporate Gift Set", "Signature Foil Business Cards"],
    recommendedFinishes: ["Matte Lamination", "Spot UV", "Gold Foil"],
  },
];

export function getIndustryBySlug(slug: string): IndustryPageData | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
