import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { PaperJourney } from "@/components/home/PaperJourney";
import { HeroSection } from "@/components/hero/HeroSection";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { ProductCollectionSection } from "@/components/home/ProductCollectionSection";
import { FinishingExplorerSection } from "@/components/home/FinishingExplorerSection";
import { StoryPreviewSection } from "@/components/home/StoryPreviewSection";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { InsideLisharoSection } from "@/components/home/InsideLisharoSection";
import { CorporateSection } from "@/components/home/CorporateSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { ClientAndTestimonialsSection } from "@/components/home/ClientAndTestimonialsSection";
import { InsightsSection } from "@/components/home/InsightsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: `${BRAND.name} — Precision Printing & Luxury Packaging | Bengaluru`,
  description:
    "LISHARO is a premium print studio and production house in Bengaluru, India. Explore foil-stamped business cards, fine stationery, custom packaging, and corporate printing.",
};

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND.legalName,
    description:
      "Precision printing, custom packaging, and tactile stationery production studio in Bengaluru, India.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HeroSection />
      <StoryPreviewSection />
      <PaperJourney />
      <BrandIntroSection />
      <ProductCollectionSection />
      <FinishingExplorerSection />
      <SelectedWorkSection />
      <InsideLisharoSection />
      <CorporateSection />
      <HowItWorksSection />
      <ClientAndTestimonialsSection />
      <InsightsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
