/**
 * LISHARO Printing Services Content
 * Replace with verified studio service specifications.
 */

export interface ServiceItem {
  slug: string;
  code: string;
  name: string;
  shortDescription: string;
  description: string;
  applications: string[];
  technicalNotes: string[];
  leadTime: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "commercial-offset-printing",
    code: "SRV-01",
    name: "Commercial Offset Printing",
    shortDescription:
      "High-precision sheet-fed lithography for consistent colour fidelity across medium and large runs.",
    description:
      "Our offset production delivers razor-sharp halftone dots, smooth ink laydown on uncoated cotton stocks, and exact Pantone spot-colour matching for brochures, books, and corporate stationery.",
    applications: ["Corporate brochures", "Annual reports", "Stationery suites", "Catalogues"],
    technicalNotes: [
      "Calibrated CMYK + Pantone spot ink workflows",
      "Supports 80 GSM to 450 GSM sheet weights",
      "Consistent batch colour repeatability",
    ],
    leadTime: "4–7 business days",
  },
  {
    slug: "precision-digital-production",
    code: "SRV-02",
    name: "Precision Digital Production",
    shortDescription:
      "Agile short-run printing with variable data capability and rapid studio turnaround.",
    description:
      "Ideal for personalised invitations, event collateral, proof runs, and agile marketing kits where speed and crisp detail matter without plate setup overhead.",
    applications: ["Short-run lookbooks", "Personalised invites", "Event kits", "Rapid proofs"],
    technicalNotes: [
      "Zero plate setup for fast turnarounds",
      "Variable data printing for names & numbering",
      "Up to 350 GSM textured and coated stocks",
    ],
    leadTime: "2–4 business days",
  },
  {
    slug: "foil-stamping-and-embossing",
    code: "SRV-03",
    name: "Foil Stamping & Embossing",
    shortDescription:
      "Custom-engraved brass dies for hot metallic foil, blind debossing, and sculpted multi-level relief.",
    description:
      "Tactile finishing transforms flat paper into a physical keepsake. We press champagne gold, copper, matte black, and custom metallic foils alongside crisp blind impressions.",
    applications: ["Luxury business cards", "Rigid box lids", "Wedding suites", "Certificates"],
    technicalNotes: [
      "CNC-engraved brass dies retained for reorders",
      "Temperature and dwell-time calibrated per stock",
      "Multi-level sculptural embossing available",
    ],
    leadTime: "5–7 business days",
  },
  {
    slug: "bespoke-packaging-engineering",
    code: "SRV-04",
    name: "Bespoke Packaging Engineering",
    shortDescription:
      "Custom structural dielines, rigid boxes, folding cartons, and precision-cut protective inserts.",
    description:
      "From CAD structural prototyping to final wrapped rigid boxes, we engineer packaging that protects your product and elevates the unboxing ritual.",
    applications: ["Rigid magnetic boxes", "Cosmetic cartons", "Retail sleeves", "Gift sets"],
    technicalNotes: [
      "1200–1500 GSM greyboard core options",
      "Custom die-cut foam, paperboard, or velvet inserts",
      "Structural white-sample prototyping before bulk run",
    ],
    leadTime: "10–14 business days",
  },
  {
    slug: "editorial-binding-and-finishing",
    code: "SRV-05",
    name: "Editorial Binding & Finishing",
    shortDescription:
      "Smyth-sewn, PUR, saddle-stitched, and Swiss-exposed spine binding for publications.",
    description:
      "Books and monographs demand structural integrity. We offer lay-flat thread-sewn binding, linen wraps, edge gilding, and precision trimming.",
    applications: ["Architecture monographs", "Brand books", "Art catalogues", "Notebooks"],
    technicalNotes: [
      "Smyth-sewn lay-flat signatures",
      "Hardcover linen and paper-over-board",
      "Edge painting and gilded fore-edges",
    ],
    leadTime: "7–12 business days",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
