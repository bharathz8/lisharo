/**
 * LISHARO Printing Infrastructure & Machinery (Sample Placeholders)
 * Replace with verified machinery models, capabilities, and factory photography/video.
 */

export interface MachineryUnit {
  id: string;
  category: string;
  name: string;
  role: string;
  capabilities: string[];
  isPlaceholder: boolean;
}

export const MACHINERY_CONTENT = {
  eyebrow: "INFRASTRUCTURE & PRODUCTION",
  headline: "Precision machinery, operated by craftspeople.",
  intro:
    "LISHARO operates its own printing and finishing infrastructure in Bengaluru—giving us direct control over colour calibration, paper grain alignment, die pressure, and turnaround schedules.",
  videoPlaceholder: {
    title: "Inside the LISHARO Press Floor",
    caption: "Studio production reel placeholder — replace with verified factory footage.",
    posterDescription: "Warm-lit sheet-fed press cylinders and brass foil-stamping bed.",
  },
  units: [
    {
      id: "offset-press",
      category: "Lithographic Offset",
      name: "Multi-Colour Sheet-Fed Offset Press",
      role: "Primary Commercial & Editorial Production",
      capabilities: [
        "Calibrated 4-colour CMYK + Pantone spot units",
        "Closed-loop spectrophotometric colour control",
        "Handles 80 GSM bond up to 450 GSM packaging board",
      ],
      isPlaceholder: true,
    },
    {
      id: "digital-press",
      category: "Digital Production",
      name: "High-Definition Digital Production Press",
      role: "Short-Run, Variable Data & Rapid Proofing",
      capabilities: [
        "1200 × 1200 dpi fine-screen registration",
        "White, metallic, and spot clear toner workflows",
        "Heavyweight textured and coated media support",
      ],
      isPlaceholder: true,
    },
    {
      id: "foil-emboss-platen",
      category: "Tactile Finishing",
      name: "Automatic Hot Foil & Die-Cutting Platen",
      role: "Brass-Die Stamping, Embossing & Precision Creasing",
      capabilities: [
        "Micro-adjustable dwell temperature and impression tonnage",
        "Multi-level sculptural embossing and blind debossing",
        "Precision kiss-cutting and structural packaging creasing",
      ],
      isPlaceholder: true,
    },
    {
      id: "bindery-line",
      category: "Bindery & Packaging",
      name: "Precision Guillotine, Folding & Smyth-Sewn Line",
      role: "Bookbinding, Rigid Box Wrapping & Edge Finishing",
      capabilities: [
        "Programmable optical-guided trimmers (±0.1mm tolerance)",
        "Thread-sewn lay-flat signature binding",
        "Rigid board grooving and linen/paper wrapping",
      ],
      isPlaceholder: true,
    },
  ] as MachineryUnit[],
} as const;

