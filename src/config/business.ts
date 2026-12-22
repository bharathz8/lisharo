/**
 * LISHARO Business & Commerce Configuration
 * Replace sample values with verified business, tax, and shipping rules before production.
 */

export const BUSINESS_CONFIG = {
  currency: {
    code: "INR",
    symbol: "₹",
    locale: "en-IN",
  },
  tax: {
    /** Standard GST rate for printed commercial goods in India (configurable) */
    gstRatePercent: 18,
    label: "GST (18%)",
    /** Replace with verified GSTIN when available */
    gstinPlaceholder: "29XXXXX0000X1Z5 (Pending Verification)",
  },
  shipping: {
    freeShippingThresholdPaise: 500000, // ₹5,000
    standardRatePaise: 25000, // ₹250
    expressRatePaise: 60000, // ₹600
    bengaluruSameDayNote: "Express studio dispatch available within Bengaluru.",
  },
  production: {
    standardLeadTimeDays: "4–6 business days",
    expressLeadTimeDays: "2–3 business days",
    artworkReviewNote:
      "Every file undergoes a manual pre-press check for bleed, resolution, and colour profile before press setup.",
  },
  /**
   * Approved client logos and testimonials.
   * Keep empty until genuine client approvals are provided.
   * Sections automatically hide when empty.
   */
  approvedClients: [] as Array<{
    id: string;
    name: string;
    logoSvgPath: string;
    industry: string;
  }>,
} as const;

