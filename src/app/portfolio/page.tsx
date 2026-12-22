import type { Metadata } from "next";
import { PrintPlate, projects } from "@/components/ui/PrintPlate";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Selected Work & Portfolio Case Studies",
  description:
    "Explore sample print and packaging case studies from LISHARO Bengaluru, including monographs, rigid boxes, letterpress invitations, and hospitality menus.",
};



export default function PortfolioPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-eyebrow text-muted">SELECTED WORK · SAMPLE CASE STUDIES</p>
          <h1 className="text-section-fluid text-charcoal">
            Crafted in paper,{" "}
            <span className="italic text-burgundy">ink, and brass.</span>
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Sample editorial case studies demonstrating our production standards
            across bookbinding, rigid packaging, letterpress, and hospitality print.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group bg-porcelain border border-border-subtle hover:border-charcoal transition-colors flex flex-col justify-between"
            >
              <PrintPlate name={projects[idx]} caption={project.industry} />
              <h2 className="px-7 pt-6 font-serif text-3xl">{project.title}</h2>
              <p className="px-7 pt-2 text-xs text-burgundy">{project.technique} · {project.material}</p>
              <div className="p-7 flex items-center justify-between gap-4">
                <p className="text-sm text-muted leading-relaxed max-w-md">
                  {project.summary}
                </p>
                <ArrowUpRight className="w-5 h-5 shrink-0 text-charcoal group-hover:text-burgundy" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
