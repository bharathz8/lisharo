/**
 * LISHARO "Our Story" — Historical Evolution of Printing & Configurable Studio Journey
 *
 * Historical notes verified against museum & academic consensus (British Library,
 * UNESCO Memory of the World / Cheongju Early Printing Museum, Gutenberg-Museum).
 * Printing did not originate with a single inventor; it evolved across East Asia,
 * the Korean peninsula, and Europe before entering the digital age.
 *
 * Founder biography and LISHARO company history fields are intentionally
 * configurable placeholders—do not invent founder details.
 */

export interface StoryChapter {
  id: string;
  number: string;
  era: string;
  title: string;
  subtitle: string;
  narrative: string[];
  historicalNote?: string;
  sourceReference?: string;
  visualMotif:
    | "stone"
    | "papermaking"
    | "woodblock"
    | "movable-type"
    | "colour-litho"
    | "digital-press"
    | "founder"
    | "lisharo-birth"
    | "next-chapter";
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "before-ink",
    number: "01",
    era: "c. 40,000 BCE — 3000 BCE",
    title: "Before Ink",
    subtitle: "The human urge to leave a permanent mark.",
    narrative: [
      "Long before alphabets or presses, human beings pressed pigment onto limestone walls and carved symbols into clay tablets. Every civilization began with a desire to make thought tangible—to carry memory beyond a single lifetime.",
      "From Indus Valley steatite seals to Mesopotamian cylinder seals pressed into wet clay, the earliest act of printing was simple and physical: pressing one surface onto another to leave an impression.",
    ],
    historicalNote:
      "Cylinder and stamp seals across Mesopotamia and the Indus Valley (c. 3500–2000 BCE) represent some of humanity's earliest repeatable relief impressions.",
    sourceReference: "British Museum & Metropolitan Museum of Art — Ancient Near Eastern & South Asian Seal Collections",
    visualMotif: "stone",
  },
  {
    id: "birth-of-paper",
    number: "02",
    era: "c. 105 CE · Han Dynasty China",
    title: "The Birth of Paper",
    subtitle: "Water, plant fibres, and a screen.",
    narrative: [
      "While early fibrous sheets existed in China prior to the 2nd century CE, court official Cai Lun standardized and refined papermaking in 105 CE using mulberry bark, hemp waste, old rags, and fishnets.",
      "Suspended in water, beaten into pulp, and lifted onto a woven bamboo screen, the fibres interlocked as they dried—creating a light, flexible, and enduring surface ready to receive ink.",
    ],
    historicalNote:
      "Papermaking spread from China across Central Asia, the Islamic world (Samarkand, Baghdad), and eventually into Europe by the 12th century.",
    sourceReference: "Book of the Later Han (Hou Hanshu) & British Library Papermaking Archives",
    visualMotif: "papermaking",
  },
  {
    id: "first-prints",
    number: "03",
    era: "7th – 9th Century CE · Tang Dynasty",
    title: "The First Prints",
    subtitle: "Woodblock printing transfers thought onto paper.",
    narrative: [
      "Artisans carved entire pages in reverse relief onto seasoned pear and jujube woodblocks. Inked with brushes and burnished by hand against dampened paper, a single block could reproduce hundreds of crisp impressions.",
      "In 868 CE, the Diamond Sutra—discovered at Dunhuang—became the world's earliest known dated, complete printed book, demonstrating extraordinary mastery of both typography and woodcut illustration.",
    ],
    historicalNote:
      "The 868 CE Diamond Sutra scroll is preserved in the British Library.",
    sourceReference: "British Library — Dunhuang International Dunhuang Programme",
    visualMotif: "woodblock",
  },
  {
    id: "movable-type",
    number: "04",
    era: "1040s · 1377 · 1450s",
    title: "Movable Type",
    subtitle: "Individual characters, infinitely recombined.",
    narrative: [
      "Around 1040 CE in Song Dynasty China, Bi Sheng crafted individual reusable characters from baked clay, setting them onto an iron plate coated with pine resin and wax.",
      "By the 13th and 14th centuries, Korean artisans pioneered cast metal movable type—culminating in the 1377 printing of the Jikji in Cheongju, the oldest extant book printed with movable metal type.",
      "In the 1450s in Mainz, Johannes Gutenberg synthesized oil-based ink, a durable lead-tin-antimony alloy, an adjustable hand mould, and a screw press—accelerating book production across Europe.",
    ],
    historicalNote:
      "Printing's movable-type revolution was a multi-century global achievement spanning China (Bi Sheng), Korea (Jikji, UNESCO Memory of the World), and Europe (Gutenberg).",
    sourceReference: "UNESCO Memory of the World Register (Jikji) & Gutenberg-Museum Mainz",
    visualMotif: "movable-type",
  },
  {
    id: "age-of-colour",
    number: "05",
    era: "1796 – 20th Century",
    title: "The Age of Colour",
    subtitle: "Lithography, separated inks, and industrial precision.",
    narrative: [
      "In 1796, Alois Senefelder invented lithography based on the simple chemical antipathy of oil and water—allowing artists and printers to reproduce tonal illustrations with unprecedented subtlety.",
      "Soon, chromolithography and four-colour halftone screening separated photographs into cyan, magenta, yellow, and black plates, layering microscopic dots to reconstruct the full spectrum on paper.",
    ],
    historicalNote:
      "Offset lithography, developed in the early 20th century, transferred ink from plate to rubber blanket to paper, protecting delicate plates and achieving crisp registration at speed.",
    sourceReference: "Smithsonian Institution — Graphic Arts Collection",
    visualMotif: "colour-litho",
  },
  {
    id: "digital-revolution",
    number: "06",
    era: "Late 20th Century – Present",
    title: "The Digital Revolution",
    subtitle: "From pixels and vector curves back to physical form.",
    narrative: [
      "Desktop publishing, PostScript vector geometry, and computer-to-plate workflows bridged digital design with physical press cylinders. Today, a designer's curve on screen can drive a laser-exposed offset plate, a digital press, or a CNC-engraved brass foil die.",
      "Yet no matter how advanced the machine, the final measure remains unchanged: how the finished piece feels when someone holds it in their hands.",
    ],
    visualMotif: "digital-press",
  },
];

/**
 * Configurable Founder & Company History Sections (Chapters 07 & 08)
 * Replace placeholders with verified founder biography and LISHARO history.
 */
export const FOUNDER_STORY_CONFIG = {
  isPlaceholder: true,
  chapterNumber: "07",
  title: "The Founder's Inspiration",
  subtitle: "A personal journey in ink, paper, and patience.",
  founderName: "Founder Name (To Be Added)",
  founderRole: "Founder, LISHARO",
  portraitPlaceholderLabel: "Founder Portrait — Replace with verified studio portrait",
  milestones: [
    {
      label: "Early Life & Inspiration",
      content: "Configurable section for the founder's early influences and first encounter with design and print.",
    },
    {
      label: "First Experience with Printing",
      content: "Configurable section describing the first press floor experience, paper textures, and craft mentors.",
    },
    {
      label: "Personal Challenges & First Machine",
      content: "Configurable section detailing early operational challenges and acquiring the first printing press.",
    },
    {
      label: "The First Order",
      content: "Configurable section recounting the studio's very first commercial or bespoke client commission.",
    },
  ],
};

export const LISHARO_BIRTH_CONFIG = {
  isPlaceholder: true,
  chapterNumber: "08",
  title: "The Birth of LISHARO",
  subtitle: "Craftsmanship anchored in Bengaluru.",
  establishmentYear: "Est. Year (Configurable)",
  overview:
    "Configurable company history section. When verified founding dates, team photographs, factory footage, and company milestones are provided, they will appear here.",
  pillars: [
    { label: "Location", value: "Bengaluru, Karnataka, India" },
    { label: "Infrastructure", value: "In-house printing & finishing press" },
    { label: "Focus", value: "Bespoke & commercial print production" },
  ],
};

