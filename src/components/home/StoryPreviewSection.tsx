import Image from "next/image";
import styles from "./PaperJourney.module.css";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_CONTENT } from "@/content/home";

export function StoryPreviewSection() {
  return (
    <section id="studio"
      aria-labelledby="story-preview-heading"
      className={styles.chapter}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Historical-to-Modern Visual Composition */}
          <div className="lg:col-span-6">
            <div className={styles.book} data-home-book aria-hidden="true">
              <div className={styles.spread}>
                <div className={styles.leftPage}>
                  <small>L I S H A R O</small>
                  <Image unoptimized src="/print/movable-type.webp" width={506} height={506} alt="" loading="lazy" />
                  <em>The art of print</em>
                </div>
                <div className={styles.rightPage}>
                  <small>F O L I O &nbsp; I</small>
                  <div className={styles.mount} data-sheet-mount><em>L</em></div>
                  <em>First impressions</em>
                </div>
                <div className={styles.cover}>
                  <Image unoptimized src="/print/cover.webp" width={840} height={1120} alt="" loading="lazy" />
                  <div className={styles.lining}/>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Story Hook */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-eyebrow text-gold">
              {HOME_CONTENT.storyPreview.eyebrow}
            </p>
            <h2
              id="story-preview-heading"
              className="text-section-fluid text-porcelain"
            >
              <span className="block">{HOME_CONTENT.storyPreview.headlineLine1}</span>
              <span className="block italic text-gold">
                {HOME_CONTENT.storyPreview.headlineLine2}
              </span>
            </h2>
            <p className="text-base sm:text-lg text-porcelain/80 max-w-xl leading-relaxed">
              {HOME_CONTENT.storyPreview.description}
            </p>
            <div className="pt-4">
              <Link
                href={HOME_CONTENT.storyPreview.ctaHref}
                className="inline-flex items-center gap-3 px-7 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-[0.14em] hover:bg-burgundy-hover transition-colors"
              >
                <span>{HOME_CONTENT.storyPreview.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
