/**
 * LISHARO Sample Product Catalogue & Specification Engine Data
 * Clearly marked sample data & demo pricing (in paise).
 * Replace with verified client catalogue and pricing in production.
 */

export interface ProductOption {
  id: string;
  label: string;
  priceDeltaPaise: number;
  multiplier?: number;
  description?: string;
}

export interface ProductQuantityTier {
  quantity: number;
  discountPercent: number;
}

export interface ProductSpecConfig {
  sizes: ProductOption[];
  paperGsm: ProductOption[];
  paperTypes: ProductOption[];
  printingSides: Array<{ id: "single" | "double"; label: string; multiplier: number }>;
  colorModes: ProductOption[];
  finishes: ProductOption[];
  quantities: ProductQuantityTier[];
  allowCustomDimensions: boolean;
  setupChargePaise: number;
}

export interface ProductItem {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  basePricePaise: number;
  hasApprovedPricing: boolean; // In demo mode, demo pricing applies; in production without approved pricing, falls back to Quote
  leadTimeDays: string;
  badge?: string;
  isFeatured: boolean;
  visualTone: "burgundy" | "ivory" | "charcoal" | "gold";
  specs: ProductSpecConfig;
}

export const PRODUCT_CATEGORIES = [
  {
    slug: "business-cards",
    name: "Business Cards",
    description: "Heavyweight cotton, duplex, and foil-stamped visiting cards.",
    sampleTag: "Sample Category",
  },
  {
    slug: "corporate-stationery",
    name: "Corporate Stationery",
    description: "Letterheads, presentation folders, envelopes, and notepads.",
    sampleTag: "Sample Category",
  },
  {
    slug: "brochures-and-flyers",
    name: "Brochures and Flyers",
    description: "Tri-fold, gate-fold, and architectural lookbooks.",
    sampleTag: "Sample Category",
  },
  {
    slug: "custom-packaging",
    name: "Custom Packaging",
    description: "Rigid magnetic boxes, folding cartons, and branded sleeves.",
    sampleTag: "Sample Category",
  },
  {
    slug: "labels-and-stickers",
    name: "Labels and Stickers",
    description: "Die-cut product labels, textured wine stocks, and seals.",
    sampleTag: "Sample Category",
  },
  {
    slug: "wedding-invitations",
    name: "Wedding Invitations",
    description: "Bespoke invitation suites, wax-ready cards, and inserts.",
    sampleTag: "Sample Category",
  },
  {
    slug: "books-and-magazines",
    name: "Books and Magazines",
    description: "Smyth-sewn monographs, catalogues, and coffee-table editions.",
    sampleTag: "Sample Category",
  },
  {
    slug: "corporate-gifting",
    name: "Corporate Gifting",
    description: "Monogrammed notebooks, desk sets, and curated gift boxes.",
    sampleTag: "Sample Category",
  },
] as const;

export const PRODUCTS: ProductItem[] = [
  {
    slug: "signature-foil-business-cards",
    name: "Signature Foil Business Cards",
    categorySlug: "business-cards",
    categoryName: "Business Cards",
    shortDescription: "600 GSM duplex cotton stock with precision hot-stamped champagne gold foil.",
    description:
      "Crafted on heavyweight archival cotton or duplex board, our Signature Foil Business Cards pair crisp offset typography with brass-die hot foil stamping for an unmistakable tactile presence.",
    basePricePaise: 240000, // ₹2,400 for base 100
    hasApprovedPricing: true,
    leadTimeDays: "4–6 business days",
    badge: "Signature",
    isFeatured: true,
    visualTone: "burgundy",
    specs: {
      sizes: [
        { id: "standard-90x54", label: "Standard (90 × 54 mm)", priceDeltaPaise: 0 },
        { id: "us-89x51", label: "Classic US (89 × 51 mm)", priceDeltaPaise: 0 },
        { id: "square-65x65", label: "Editorial Square (65 × 65 mm)", priceDeltaPaise: 35000 },
      ],
      paperGsm: [
        { id: "400gsm", label: "400 GSM", priceDeltaPaise: 0 },
        { id: "540gsm", label: "540 GSM", priceDeltaPaise: 50000 },
        { id: "600gsm", label: "600 GSM Duplex", priceDeltaPaise: 90000 },
      ],
      paperTypes: [
        { id: "uncoated-cotton", label: "100% Cotton Uncoated", priceDeltaPaise: 40000 },
        { id: "velvet-matte", label: "Silk Matte Board", priceDeltaPaise: 0 },
        { id: "charcoal-dyed", label: "Deep Charcoal Dyed", priceDeltaPaise: 60000 },
      ],
      printingSides: [
        { id: "single", label: "Single Sided", multiplier: 1 },
        { id: "double", label: "Double Sided", multiplier: 1.25 },
      ],
      colorModes: [
        { id: "cmyk", label: "Full Colour CMYK", priceDeltaPaise: 0 },
        { id: "pantone-1", label: "Single Spot Pantone", priceDeltaPaise: 30000 },
        { id: "foil-only", label: "Foil Stamp Only", priceDeltaPaise: 0 },
      ],
      finishes: [
        { id: "gold-foil", label: "Champagne Gold Foil", priceDeltaPaise: 85000 },
        { id: "blind-deboss", label: "Blind Debossing", priceDeltaPaise: 65000 },
        { id: "edge-gilding", label: "Painted / Gilded Edges", priceDeltaPaise: 95000 },
        { id: "soft-touch", label: "Soft-Touch Matte Lamination", priceDeltaPaise: 30000 },
      ],
      quantities: [
        { quantity: 100, discountPercent: 0 },
        { quantity: 250, discountPercent: 12 },
        { quantity: 500, discountPercent: 22 },
        { quantity: 1000, discountPercent: 32 },
      ],
      allowCustomDimensions: true,
      setupChargePaise: 45000,
    },
  },
  {
    slug: "executive-cotton-letterheads",
    name: "Executive Cotton Letterheads",
    categorySlug: "corporate-stationery",
    categoryName: "Corporate Stationery",
    shortDescription: "Archival 120 GSM laid and cotton stationery with blind emboss option.",
    description:
      "Designed for formal correspondence and boardroom proposals. Smooth fountain-pen friendly surface with crisp Pantone or blind-embossed masthead options.",
    basePricePaise: 320000,
    hasApprovedPricing: true,
    leadTimeDays: "4–5 business days",
    isFeatured: true,
    visualTone: "ivory",
    specs: {
      sizes: [
        { id: "a4", label: "A4 (210 × 297 mm)", priceDeltaPaise: 0 },
        { id: "letter", label: "US Letter (216 × 279 mm)", priceDeltaPaise: 15000 },
      ],
      paperGsm: [
        { id: "100gsm", label: "100 GSM", priceDeltaPaise: 0 },
        { id: "120gsm", label: "120 GSM", priceDeltaPaise: 45000 },
        { id: "160gsm", label: "160 GSM Heavy", priceDeltaPaise: 85000 },
      ],
      paperTypes: [
        { id: "natural-ivory", label: "Natural Warm Ivory Laid", priceDeltaPaise: 35000 },
        { id: "pure-cotton", label: "Archival Cotton White", priceDeltaPaise: 50000 },
        { id: "superfine-bond", label: "Superfine Smooth Bond", priceDeltaPaise: 0 },
      ],
      printingSides: [
        { id: "single", label: "Single Sided", multiplier: 1 },
        { id: "double", label: "Double Sided", multiplier: 1.3 },
      ],
      colorModes: [
        { id: "cmyk", label: "Full Colour CMYK", priceDeltaPaise: 0 },
        { id: "pantone-2", label: "2-Colour Offset Pantone", priceDeltaPaise: 40000 },
      ],
      finishes: [
        { id: "embossing", label: "Blind Crest Embossing", priceDeltaPaise: 90000 },
        { id: "gold-foil", label: "Gold Foil Header", priceDeltaPaise: 110000 },
      ],
      quantities: [
        { quantity: 250, discountPercent: 0 },
        { quantity: 500, discountPercent: 15 },
        { quantity: 1000, discountPercent: 25 },
        { quantity: 2500, discountPercent: 35 },
      ],
      allowCustomDimensions: false,
      setupChargePaise: 50000,
    },
  },
  {
    slug: "editorial-lookbook-brochures",
    name: "Editorial Lookbook Brochures",
    categorySlug: "brochures-and-flyers",
    categoryName: "Brochures and Flyers",
    shortDescription: "Precision-creased multi-panel brochures with satin or uncoated tactile stock.",
    description:
      "Engineered for architectural portfolios, hospitality menus, and luxury product launches. Clean machine scoring prevents cracking across dark ink solids.",
    basePricePaise: 480000,
    hasApprovedPricing: true,
    leadTimeDays: "5–7 business days",
    isFeatured: true,
    visualTone: "charcoal",
    specs: {
      sizes: [
        { id: "a4-trifold", label: "A4 Tri-Fold (210 × 297 mm open)", priceDeltaPaise: 0 },
        { id: "a3-bifold", label: "A3 Bi-Fold (297 × 420 mm open)", priceDeltaPaise: 85000 },
        { id: "square-210", label: "Square Folded (210 × 210 mm)", priceDeltaPaise: 45000 },
      ],
      paperGsm: [
        { id: "170gsm", label: "170 GSM", priceDeltaPaise: 0 },
        { id: "250gsm", label: "250 GSM", priceDeltaPaise: 65000 },
        { id: "300gsm", label: "300 GSM Cover", priceDeltaPaise: 110000 },
      ],
      paperTypes: [
        { id: "matte-art", label: "Silk Matte Art Paper", priceDeltaPaise: 0 },
        { id: "uncoated-ivory", label: "Warm Ivory Uncoated", priceDeltaPaise: 55000 },
      ],
      printingSides: [
        { id: "double", label: "Double Sided", multiplier: 1 },
        { id: "single", label: "Single Sided", multiplier: 0.85 },
      ],
      colorModes: [
        { id: "cmyk", label: "Full Colour CMYK", priceDeltaPaise: 0 },
      ],
      finishes: [
        { id: "matte-lamination", label: "Matte Lamination", priceDeltaPaise: 45000 },
        { id: "spot-uv", label: "Selective Spot UV", priceDeltaPaise: 95000 },
        { id: "gold-foil", label: "Cover Gold Foil", priceDeltaPaise: 120000 },
      ],
      quantities: [
        { quantity: 100, discountPercent: 0 },
        { quantity: 250, discountPercent: 14 },
        { quantity: 500, discountPercent: 24 },
        { quantity: 1000, discountPercent: 34 },
      ],
      allowCustomDimensions: true,
      setupChargePaise: 60000,
    },
  },
  {
    slug: "rigid-magnetic-packaging-box",
    name: "Rigid Magnetic Presentation Box",
    categorySlug: "custom-packaging",
    categoryName: "Custom Packaging",
    shortDescription: "1200 GSM greyboard wrapped in textured specialty paper with custom foam/board insert.",
    description:
      "Bespoke structural packaging built to cradle luxury retail, fragrances, watches, and corporate welcome kits. Custom dieline engineering included.",
    basePricePaise: 1850000,
    hasApprovedPricing: false, // Demonstrates automatic Request a Quote fallback when not approved
    leadTimeDays: "10–14 business days",
    badge: "Custom Dieline",
    isFeatured: true,
    visualTone: "gold",
    specs: {
      sizes: [
        { id: "compact-200", label: "Compact (200 × 150 × 65 mm)", priceDeltaPaise: 0 },
        { id: "medium-280", label: "Medium (280 × 210 × 85 mm)", priceDeltaPaise: 450000 },
        { id: "large-350", label: "Large (350 × 260 × 100 mm)", priceDeltaPaise: 850000 },
      ],
      paperGsm: [
        { id: "1200gsm", label: "1200 GSM Rigid Board", priceDeltaPaise: 0 },
        { id: "1500gsm", label: "1500 GSM Heavy Rigid", priceDeltaPaise: 320000 },
      ],
      paperTypes: [
        { id: "buckram-linen", label: "Textured Linen Wrap", priceDeltaPaise: 250000 },
        { id: "soft-touch-charcoal", label: "Soft-Touch Charcoal", priceDeltaPaise: 200000 },
        { id: "ivory-cotton", label: "Warm Ivory Uncoated", priceDeltaPaise: 180000 },
      ],
      printingSides: [
        { id: "single", label: "Exterior Wrap", multiplier: 1 },
        { id: "double", label: "Interior + Exterior Print", multiplier: 1.35 },
      ],
      colorModes: [
        { id: "pantone-1", label: "Pantone + Foil", priceDeltaPaise: 0 },
        { id: "cmyk", label: "Full Colour CMYK", priceDeltaPaise: 0 },
      ],
      finishes: [
        { id: "gold-foil", label: "Champagne Gold Foil", priceDeltaPaise: 250000 },
        { id: "debossing", label: "Deep Debossed Lid", priceDeltaPaise: 220000 },
        { id: "custom-insert", label: "Die-Cut Velvet / Foam Insert", priceDeltaPaise: 380000 },
      ],
      quantities: [
        { quantity: 50, discountPercent: 0 },
        { quantity: 100, discountPercent: 10 },
        { quantity: 250, discountPercent: 20 },
        { quantity: 500, discountPercent: 30 },
      ],
      allowCustomDimensions: true,
      setupChargePaise: 250000,
    },
  },
  {
    slug: "textured-bottle-product-labels",
    name: "Textured Estate Product Labels",
    categorySlug: "labels-and-stickers",
    categoryName: "Labels and Stickers",
    shortDescription: "Moisture-resistant cotton and laid adhesive labels with metallic foil accents.",
    description:
      "Formulated for apothecary bottles, artisan food jars, and specialty beverages. High-tack adhesive with crisp die-cut contours.",
    basePricePaise: 195000,
    hasApprovedPricing: true,
    leadTimeDays: "4–6 business days",
    isFeatured: false,
    visualTone: "ivory",
    specs: {
      sizes: [
        { id: "60x90", label: "60 × 90 mm", priceDeltaPaise: 0 },
        { id: "80x120", label: "80 × 120 mm", priceDeltaPaise: 35000 },
        { id: "round-50", label: "50 mm Diameter", priceDeltaPaise: 0 },
      ],
      paperGsm: [
        { id: "100gsm-adh", label: "100 GSM Estate Stock", priceDeltaPaise: 0 },
        { id: "120gsm-cotton", label: "120 GSM Cotton Adhesive", priceDeltaPaise: 45000 },
      ],
      paperTypes: [
        { id: "laid-ivory", label: "Warm Ivory Laid", priceDeltaPaise: 0 },
        { id: "clear-bopp", label: "Clear Matte BOPP", priceDeltaPaise: 25000 },
      ],
      printingSides: [{ id: "single", label: "Single Sided", multiplier: 1 }],
      colorModes: [{ id: "cmyk", label: "CMYK + White Ink", priceDeltaPaise: 0 }],
      finishes: [
        { id: "gold-foil", label: "Gold Foil Accent", priceDeltaPaise: 65000 },
        { id: "matte-varnish", label: "Water-Resistant Matte Varnish", priceDeltaPaise: 25000 },
      ],
      quantities: [
        { quantity: 250, discountPercent: 0 },
        { quantity: 500, discountPercent: 15 },
        { quantity: 1000, discountPercent: 28 },
      ],
      allowCustomDimensions: true,
      setupChargePaise: 35000,
    },
  },
  {
    slug: "heirloom-wedding-invitation-suite",
    name: "Heirloom Wedding Invitation Suite",
    categorySlug: "wedding-invitations",
    categoryName: "Wedding Invitations",
    shortDescription: "Letterpress and gold-foil invitation cards with matching lined envelopes.",
    description:
      "Bespoke celebratory stationery pressed onto thick cotton stock. Includes main invite, RSVP insert, and custom-creased envelope.",
    basePricePaise: 950000,
    hasApprovedPricing: true,
    leadTimeDays: "7–10 business days",
    badge: "Bespoke Suite",
    isFeatured: true,
    visualTone: "burgundy",
    specs: {
      sizes: [
        { id: "5x7", label: "5 × 7 inches (127 × 178 mm)", priceDeltaPaise: 0 },
        { id: "a5", label: "A5 (148 × 210 mm)", priceDeltaPaise: 80000 },
      ],
      paperGsm: [
        { id: "450gsm", label: "450 GSM Cotton", priceDeltaPaise: 0 },
        { id: "600gsm", label: "600 GSM Museum Cotton", priceDeltaPaise: 220000 },
      ],
      paperTypes: [
        { id: "warm-ivory-cotton", label: "Warm Ivory 100% Cotton", priceDeltaPaise: 0 },
        { id: "heritage-burgundy", label: "Heritage Burgundy Dyed", priceDeltaPaise: 150000 },
      ],
      printingSides: [
        { id: "single", label: "Single Sided", multiplier: 1 },
        { id: "double", label: "Double Sided", multiplier: 1.2 },
      ],
      colorModes: [
        { id: "pantone-1", label: "Letterpress Ink", priceDeltaPaise: 0 },
        { id: "foil-only", label: "Gold Foil Only", priceDeltaPaise: 0 },
      ],
      finishes: [
        { id: "gold-foil", label: "Champagne Gold Foil", priceDeltaPaise: 200000 },
        { id: "blind-deboss", label: "Deep Letterpress Deboss", priceDeltaPaise: 180000 },
        { id: "deckle-edge", label: "Hand-Torn Deckle Edge", priceDeltaPaise: 160000 },
      ],
      quantities: [
        { quantity: 100, discountPercent: 0 },
        { quantity: 200, discountPercent: 10 },
        { quantity: 300, discountPercent: 18 },
        { quantity: 500, discountPercent: 25 },
      ],
      allowCustomDimensions: true,
      setupChargePaise: 120000,
    },
  },
  {
    slug: "smyth-sewn-editorial-monograph",
    name: "Smyth-Sewn Editorial Monograph",
    categorySlug: "books-and-magazines",
    categoryName: "Books and Magazines",
    shortDescription: "Lay-flat thread-sewn catalogues, art books, and corporate annual reports.",
    description:
      "Bound with durable linen thread so spreads open completely flat without spine stress. Ideal for architecture studios, galleries, and brand books.",
    basePricePaise: 1450000,
    hasApprovedPricing: false,
    leadTimeDays: "8–12 business days",
    isFeatured: false,
    visualTone: "charcoal",
    specs: {
      sizes: [
        { id: "a4", label: "A4 Portrait (210 × 297 mm)", priceDeltaPaise: 0 },
        { id: "b5", label: "B5 Editorial (176 × 250 mm)", priceDeltaPaise: -150000 },
      ],
      paperGsm: [
        { id: "130gsm-inner", label: "130 GSM Inner / 300 GSM Cover", priceDeltaPaise: 0 },
        { id: "150gsm-inner", label: "150 GSM Uncoated / Hardcover", priceDeltaPaise: 450000 },
      ],
      paperTypes: [
        { id: "munken-ivory", label: "Natural Ivory Uncoated", priceDeltaPaise: 0 },
        { id: "silk-art", label: "Silk Matte Art", priceDeltaPaise: 0 },
      ],
      printingSides: [{ id: "double", label: "Double Sided Spreads", multiplier: 1 }],
      colorModes: [{ id: "cmyk", label: "High-Definition CMYK", priceDeltaPaise: 0 }],
      finishes: [
        { id: "gold-foil", label: "Spine & Cover Gold Foil", priceDeltaPaise: 180000 },
        { id: "debossing", label: "Cover Blind Deboss", priceDeltaPaise: 150000 },
      ],
      quantities: [
        { quantity: 50, discountPercent: 0 },
        { quantity: 100, discountPercent: 15 },
        { quantity: 250, discountPercent: 25 },
      ],
      allowCustomDimensions: true,
      setupChargePaise: 180000,
    },
  },
  {
    slug: "monogrammed-corporate-gift-set",
    name: "Monogrammed Corporate Gift Set",
    categorySlug: "corporate-gifting",
    categoryName: "Corporate Gifting",
    shortDescription: "Linen-bound notebook, archival pen sleeve, and custom presentation box.",
    description:
      "Thoughtfully composed executive gifting featuring foil-monogrammed hardcover notebooks and bespoke outer sleeves.",
    basePricePaise: 1250000,
    hasApprovedPricing: true,
    leadTimeDays: "7–10 business days",
    isFeatured: false,
    visualTone: "gold",
    specs: {
      sizes: [
        { id: "a5-set", label: "A5 Notebook + Box Set", priceDeltaPaise: 0 },
      ],
      paperGsm: [
        { id: "100gsm-cream", label: "100 GSM Cream Ruled/Dotted", priceDeltaPaise: 0 },
      ],
      paperTypes: [
        { id: "linen-cover", label: "Italian Linen Hardcover", priceDeltaPaise: 0 },
      ],
      printingSides: [{ id: "single", label: "Cover + Belly Band", multiplier: 1 }],
      colorModes: [{ id: "foil-only", label: "Foil Monogram", priceDeltaPaise: 0 }],
      finishes: [
        { id: "gold-foil", label: "Champagne Gold Foil", priceDeltaPaise: 120000 },
        { id: "debossing", label: "Blind Debossed Crest", priceDeltaPaise: 95000 },
      ],
      quantities: [
        { quantity: 25, discountPercent: 0 },
        { quantity: 50, discountPercent: 10 },
        { quantity: 100, discountPercent: 18 },
      ],
      allowCustomDimensions: false,
      setupChargePaise: 95000,
    },
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug?: string): ProductItem[] {
  if (!categorySlug || categorySlug === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}
