import { HOME_CONTENT } from "@/content/home";

export function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="bg-porcelain py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-16">
          <p className="text-eyebrow text-muted mb-3">
            {HOME_CONTENT.howItWorks.eyebrow}
          </p>
          <h2 id="how-it-works-heading" className="text-section-fluid text-charcoal">
            {HOME_CONTENT.howItWorks.headline}
          </h2>
        </div>

        {/* Animated Progress Line (Desktop) */}
        <div className="hidden lg:block relative h-px bg-border-subtle mb-10">
          <div
            className="process-rule absolute inset-0 bg-burgundy origin-left"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {HOME_CONTENT.howItWorks.steps.map((step) => (
            <div
              key={step.number}
              className="border-t lg:border-t-0 border-border-subtle pt-6 lg:pt-0 space-y-3"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-burgundy block">
                {step.number}
              </span>
              <h3 className="font-serif text-2xl text-charcoal">{step.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
