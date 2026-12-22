import { HOME_CONTENT } from "@/content/home";

export function BrandIntroSection() {
  return (
    <section
      aria-labelledby="brand-intro-heading"
      className="bg-porcelain py-24 sm:py-32 lg:py-40 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Large Editorial Typography */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-eyebrow text-muted">{HOME_CONTENT.intro.eyebrow}</p>
            <h2
              id="brand-intro-heading"
              className="text-section-fluid text-charcoal"
            >
              <span className="block">{HOME_CONTENT.intro.headlineLine1}</span>
              <span className="block italic text-burgundy">
                {HOME_CONTENT.intro.headlineLine2}
              </span>
            </h2>

            <div className="studio-paper" data-lazy-print="" />
          </div>

          {/* Right Column: Brand Introduction & Material Notes */}
          <div className="lg:col-span-6 lg:pt-12 space-y-8 max-w-xl">
            <div className="space-y-6 text-base sm:text-lg text-charcoal/85 leading-relaxed">
              {HOME_CONTENT.intro.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border-subtle">
              {HOME_CONTENT.intro.materialNotes.map((note) => (
                <div key={note.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {note.label}
                  </dt>
                  <dd className="font-display text-sm font-medium text-charcoal mt-1.5">
                    {note.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
