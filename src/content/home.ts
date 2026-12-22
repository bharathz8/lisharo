/**
 * LISHARO Homepage Content Configuration
 * Replace copy, media paths, and section labels here.
 */

export const HOME_CONTENT = {
  hero: {
    eyebrow: "PREMIUM PRINT STUDIO — BENGALURU",
    headlineLine1: "Make a lasting",
    headlineLine2Italic: "impression.",
    supportingText:
      "Fine stationery, luxury packaging and precision printing for brands that care about every detail.",
    primaryCta: {
      label: "Explore Products",
      href: "/products",
    },
    secondaryCta: {
      label: "Discover Our Story",
      href: "/our-story",
    },
    collections: [
      { id: "signature-cards", index: "01", total: "04", label: "Signature Cards" },
      { id: "fine-stationery", index: "02", total: "04", label: "Fine Stationery" },
      { id: "premium-packaging", index: "03", total: "04", label: "Premium Packaging" },
      { id: "editorial-prints", index: "04", total: "04", label: "Editorial Prints" },
    ],
  },
  intro: {
    eyebrow: "THE STUDIO ETHOS",
    headlineLine1: "Every detail",
    headlineLine2: "leaves a mark.",
    paragraphs: [
      "Long before a word is read, paper speaks. Its weight in the hand, the tooth of cotton fibre, the crispness of a debossed edge, and the quiet catch of gold foil on deep charcoal.",
      "At LISHARO in Bengaluru, we pair calibrated commercial printing machinery with deliberate material craft—serving founders, design studios, corporate teams, and individuals who care about how their work is held.",
    ],
    materialNotes: [
      { label: "Paper Weights", value: "90 GSM — 700 GSM Duplex" },
      { label: "Finishing", value: "Foil, Emboss, Deboss, Spot UV" },
      { label: "Production", value: "Bengaluru Studio & Press" },
    ],
  },
  finishingExplorer: {
    eyebrow: "THE ART OF FINISHING",
    headline: "Tactile craft, illuminated.",
    description:
      "Select a finishing technique and move the studio light across the sample to observe how ink, paper grain, and metallic foil respond.",
    finishes: [
      {
        id: "gold-foil",
        name: "Gold Foil",
        code: "FIN-01",
        summary: "Hot-stamped champagne metallic foil pressed with heated brass dies for sharp specular highlights.",
        specs: "Brass die · 110°C transfer · Champagne Gold #B89B68",
      },
      {
        id: "embossing",
        name: "Embossing",
        code: "FIN-02",
        summary: "Sculpted multi-level relief raised above the paper plane, creating crisp architectural shadows.",
        specs: "3D sculpted die · Up to 0.8mm relief · Cotton & 400+ GSM stocks",
      },
      {
        id: "debossing",
        name: "Debossing",
        code: "FIN-03",
        summary: "Deeply pressed letterforms and crests recessed into thick uncoated cotton or duplex board.",
        specs: "Letterpress impression · Tactile depth · Uncoated & textured stocks",
      },
      {
        id: "matte-finish",
        name: "Matte Finish",
        code: "FIN-04",
        summary: "Velvety, non-reflective protective lamination that deepens rich charcoal and heritage burgundy tones.",
        specs: "Soft-touch / Silk matte · Zero glare · Scuff-resistant",
      },
      {
        id: "gloss-finish",
        name: "Gloss Finish",
        code: "FIN-05",
        summary: "High-clarity sheen that amplifies photographic contrast and saturated editorial colour.",
        specs: "High-gloss coating · Vivid colour depth · Protective seal",
      },
      {
        id: "spot-uv",
        name: "Spot UV",
        code: "FIN-06",
        summary: "Precision-cured raised gloss varnish applied selectively over matte surfaces for quiet contrast.",
        specs: "Selective UV polymer · Matte-to-gloss interplay · Fine detail",
      },
      {
        id: "textured-paper",
        name: "Textured Paper",
        code: "FIN-07",
        summary: "Unbleached cotton, felt-marked, and laid archival papers chosen for natural fibre character.",
        specs: "300–600 GSM · Acid-free archival · Tactile grain",
      },
    ],
  },
  storyPreview: {
    eyebrow: "OUR STORY",
    headlineLine1: "Before LISHARO,",
    headlineLine2: "there was the first impression.",
    description:
      "From carved woodblocks and early movable type to calibrated modern presses—trace the craft of printing across centuries before arriving at our studio in Bengaluru.",
    ctaLabel: "Experience Our Story",
    ctaHref: "/our-story",
  },
  corporate: {
    eyebrow: "FOR ENTERPRISE & TEAMS",
    headlineLine1: "Built for brands.",
    headlineLine2: "Ready for scale.",
    description:
      "Consistent colour calibration, dedicated account coordination, and repeatable production runs for organisations that cannot compromise on brand standards.",
    capabilities: [
      {
        title: "Bulk Requirements",
        detail: "Scheduled commercial offset and high-volume digital runs with consistent batch tolerances.",
      },
      {
        title: "Corporate Stationery",
        detail: "Unified letterheads, visiting cards, folders, and envelopes colour-matched to your brand guidelines.",
      },
      {
        title: "Brand Consistency",
        detail: "Pantone and CMYK profile archiving so every reprint matches the approved master proof.",
      },
      {
        title: "Custom Packaging",
        detail: "Rigid boxes, sleeves, inserts, and branded mailers engineered to exact product dimensions.",
      },
      {
        title: "Dedicated Quotations",
        detail: "Structured B2B estimates with clear material breakdowns, lead times, and GST invoicing.",
      },
      {
        title: "Repeat Ordering",
        detail: "Archived approved artwork and dies for effortless reorders across offices and teams.",
      },
    ],
    ctaLabel: "Discuss Your Requirements",
    ctaHref: "/corporate",
  },
  howItWorks: {
    eyebrow: "PRODUCTION WORKFLOW",
    headline: "From brief to press.",
    steps: [
      {
        number: "01",
        title: "Choose your product",
        description: "Select from our curated print formats or request a bespoke specification.",
      },
      {
        number: "02",
        title: "Configure specifications",
        description: "Dial in dimensions, paper GSM, ink sides, and tactile finishes.",
      },
      {
        number: "03",
        title: "Upload your artwork",
        description: "Submit print-ready files securely in PDF, AI, PSD, TIFF, or high-res formats.",
      },
      {
        number: "04",
        title: "Review and approve",
        description: "Our pre-press team verifies bleed, resolution, and die lines before production.",
      },
      {
        number: "05",
        title: "Print and deliver",
        description: "Produced in-house in Bengaluru, quality-checked, and dispatched safely.",
      },
    ],
  },
  finalCta: {
    eyebrow: "BEGIN A PROJECT",
    headlineLine1: "Let's make something",
    headlineLine2: "worth holding.",
    primaryCta: { label: "Start Your Project", href: "/products" },
    secondaryCta: { label: "Request a Quote", href: "/get-quote" },
  },
} as const;
