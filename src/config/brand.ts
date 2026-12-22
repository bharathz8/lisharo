/**
 * LISHARO Brand Configuration
 * Centralized brand identity tokens. Replace values here when final brand assets are ready.
 */

export const BRAND = {
  name: "LISHARO",
  legalName: "LISHARO Print Studio",
  tagline: "Precision Printing & Craftsmanship",
  location: "Bengaluru, India",
  region: "Bengaluru, Karnataka, India",
  logo: {
    /** Set to an SVG path (e.g. "/images/lisharo-logo.svg") when final SVG logo is ready */
    svgPath: null as string | null,
    wordmark: "LISHARO",
    submark: "PRINT STUDIO — BENGALURU",
    alt: "LISHARO — Precision Printing & Craftsmanship",
  },
  colors: {
    warmIvory: "#F8F6F0",
    porcelainWhite: "#FFFEFB",
    deepCharcoal: "#191919",
    champagneGold: "#B89B68",
    warmTaupe: "#A49A8B",
    heritageBurgundy: "#692D36",
    // Accessible darker variants for small text on ivory/porcelain (WCAG 2.2 AA)
    charcoalMuted: "#4A4742",
    burgundyHover: "#54222A",
    taupeBorder: "#D9D2C5",
  },
  /**
   * Controls whether demo pricing and sample catalogue items are active.
   * In production without approved pricing, products automatically fall back to Request a Quote.
   */
  isDemoPricingEnabled: process.env.NEXT_PUBLIC_ENABLE_DEMO_PRICING !== "false",
} as const;

