import type { Metadata } from "next";
import { OurStoryExperience } from "@/components/story/OurStoryExperience";

export const metadata: Metadata = {
  title: "Our Story — From the First Impression to LISHARO",
  description:
    "Explore the evolution of printing from ancient seals, papermaking, and movable type to LISHARO's precision print studio in Bengaluru.",
};

export default function OurStoryPage() {
  return <OurStoryExperience />;
}
