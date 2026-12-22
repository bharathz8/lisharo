import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS, getPortfolioBySlug } from "@/content/portfolio";

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  return { title: project.title, description: project.summary };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) notFound();

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-charcoal">Home</Link>
          <span>/</span>
          <Link href="/portfolio" className="hover:text-charcoal">Our Work</Link>
          <span>/</span>
          <span className="text-charcoal">{project.title}</span>
        </nav>

        <div className="max-w-4xl space-y-5">
          <p className="text-eyebrow text-muted">
            {project.industry} · {project.technique}
          </p>
          <h1 className="text-section-fluid text-charcoal">{project.title}</h1>
          <p className="text-lg text-muted leading-relaxed">{project.summary}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8 bg-porcelain border border-border-subtle p-8 sm:p-10">
            <div className="space-y-2">
              <h2 className="text-eyebrow text-burgundy">The Production Challenge</h2>
              <p className="text-base text-charcoal/85 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2 pt-6 border-t border-border-subtle">
              <h2 className="text-eyebrow text-burgundy">Studio Execution</h2>
              <p className="text-base text-charcoal/85 leading-relaxed">
                {project.execution}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-charcoal text-porcelain p-8 sm:p-10 space-y-6">
            <h2 className="text-eyebrow text-gold">Technical Specifications</h2>
            <dl className="divide-y divide-gold/20">
              {project.specifications.map((spec) => (
                <div key={spec.label} className="py-3.5 flex justify-between gap-4">
                  <dt className="font-mono text-xs text-porcelain/65">{spec.label}</dt>
                  <dd className="font-display text-sm text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="pt-4">
              <Link
                href={`/get-quote?reference=${encodeURIComponent(project.title)}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider hover:bg-burgundy-hover transition-colors"
              >
                <span>Commission Similar Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
