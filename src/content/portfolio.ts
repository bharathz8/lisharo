/**
 * LISHARO Selected Work & Portfolio Case Studies (Sample Data)
 * Replace with verified studio photography and client-approved project case studies.
 */

export interface PortfolioProject {
  slug: string;
  title: string;
  industry: string;
  technique: string;
  material: string;
  summary: string;
  challenge: string;
  execution: string;
  specifications: Array<{ label: string; value: string }>;
  visualTone: "burgundy" | "ivory" | "charcoal" | "gold";
  isSample: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "atelier-monograph-series",
    title: "Architectural Monograph & Slipcase",
    industry: "Architecture & Design",
    technique: "Smyth-Sewn Offset + Blind Debossing",
    material: "140 GSM Uncoated Cotton & Linen Board",
    summary:
      "A 196-page lay-flat architectural monograph housed in a rigid buckram slipcase with a deep blind-debossed spine.",
    challenge:
      "Preserve subtle concrete and timber tonal gradients on uncoated archival paper without ink dot gain.",
    execution:
      "Calibrated stochastic screening on 140 GSM natural ivory uncoated stock, thread-sewn in 16-page signatures for effortless flat opening.",
    specifications: [
      { label: "Format", value: "240 × 320 mm Portrait" },
      { label: "Binding", value: "Smyth-Sewn Hardcover + Slipcase" },
      { label: "Interior Stock", value: "140 GSM Natural Ivory Uncoated" },
      { label: "Finishing", value: "Blind Deboss + Champagne Foil Title" },
    ],
    visualTone: "ivory",
    isSample: true,
  },
  {
    slug: "botanical-apothecary-packaging",
    title: "Botanical Apothecary Rigid Box Suite",
    industry: "Beauty & Wellness",
    technique: "Hot Foil Stamping + Custom Die-Cut Insert",
    material: "1200 GSM Greyboard + Textured Linen Wrap",
    summary:
      "Tactile rigid presentation boxes and moisture-resistant estate paper bottle labels for a small-batch skincare line.",
    challenge:
      "Ensure zero scuffing across deep charcoal wraps while maintaining crisp 0.4mm gold foil botanical linework.",
    execution:
      "Wrapped in dyed matte charcoal linen paper, stamped with a CNC-engraved brass die, and paired with precision-cut paperboard cradles.",
    specifications: [
      { label: "Core", value: "1200 GSM High-Density Greyboard" },
      { label: "Wrap", value: "Dyed Charcoal Linen Paper" },
      { label: "Foil", value: "Champagne Gold Hot Foil" },
      { label: "Labels", value: "120 GSM Textured Estate Stock" },
    ],
    visualTone: "charcoal",
    isSample: true,
  },
  {
    slug: "heritage-celebration-suite",
    title: "Heritage Letterpress Invitation Suite",
    industry: "Bespoke Events",
    technique: "Letterpress Debossing + Edge Gilding",
    material: "600 GSM 100% Cotton Museum Board",
    summary:
      "Multi-card celebration suite featuring deep letterpress impressions, champagne foil borders, and hand-finished envelopes.",
    challenge:
      "Achieve deep tactile bite on both sides of the card without show-through.",
    execution:
      "Duplex-laminated two 300 GSM cotton sheets post-impression, finished with champagne metallic edge gilding.",
    specifications: [
      { label: "Stock", value: "600 GSM Duplex 100% Cotton" },
      { label: "Impression", value: "Letterpress + Hot Foil" },
      { label: "Edge Finish", value: "Champagne Gold Edge Gilding" },
      { label: "Envelopes", value: "160 GSM Custom-Creased Cotton" },
    ],
    visualTone: "burgundy",
    isSample: true,
  },
  {
    slug: "hospitality-tasting-menus",
    title: "Fine Dining Tasting Menu & Wine List",
    industry: "Hospitality",
    technique: "Offset Lithography + Brass Screw-Post Binding",
    material: "300 GSM Textured Felt-Marked Stock",
    summary:
      "Modular tasting menus and wine lists engineered for daily table handling and seasonal page swaps.",
    challenge:
      "Combine warm, tactile paper character with resistance to table moisture and frequent handling.",
    execution:
      "Printed on acid-free felt-marked ivory stock with protective matte micro-varnish and concealed brass screw-post spines.",
    specifications: [
      { label: "Stock", value: "300 GSM Felt-Marked Ivory" },
      { label: "Binding", value: "Concealed Brass Screw-Post" },
      { label: "Protection", value: "Matte Protective Varnish" },
      { label: "Cover", value: "Burgundy Buckram + Gold Foil" },
    ],
    visualTone: "gold",
    isSample: true,
  },
];

export function getPortfolioBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
