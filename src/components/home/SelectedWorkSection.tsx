import { PrintPlate, projects } from "@/components/ui/PrintPlate";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/content/portfolio";



export function SelectedWorkSection() {
  return (
    <section
      aria-labelledby="selected-work-heading"
      className="bg-ivory py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-eyebrow text-muted mb-3">
              SELECTED WORK
            </p>
            <h2
              id="selected-work-heading"
              className="text-section-fluid text-charcoal"
            >
              Craft in <span className="italic text-burgundy">physical form.</span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="editorial-link font-display text-xs uppercase tracking-[0.14em] text-charcoal hover:text-burgundy"
          >
            <span>Explore Portfolio</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Horizontal Editorial Track on Desktop / Clean Stack on Mobile */}
        <div className="flex flex-col md:flex-row gap-8 md:overflow-x-auto md:pb-6 snap-x snap-mandatory">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group md:min-w-[440px] lg:min-w-[500px] snap-start bg-porcelain border border-border-subtle hover:border-charcoal transition-colors flex flex-col justify-between"
            >
              <PrintPlate name={projects[idx]} caption={project.isSample ? "Sample case study" : project.industry} />
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-burgundy transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 text-muted group-hover:text-burgundy transition-colors mt-1.5"
                    strokeWidth={1.5}
                  />
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {project.summary}
                </p>
                <div className="pt-3 border-t border-border-subtle flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] text-charcoal/80">
                  <span>{project.material} · {project.technique}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
