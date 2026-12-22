import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES, getIndustryBySlug } from "@/content/industries";

export async function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry Not Found" };
  return { title: industry.name, description: industry.description };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-charcoal">Home</Link>
          <span>/</span>
          <Link href="/industries" className="hover:text-charcoal">Industries</Link>
          <span>/</span>
          <span className="text-charcoal">{industry.name}</span>
        </nav>

        <div className="max-w-3xl space-y-5">
          <p className="text-eyebrow text-muted">{industry.eyebrow}</p>
          <h1 className="text-section-fluid text-charcoal">{industry.headline}</h1>
          <p className="text-lg text-muted leading-relaxed">{industry.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-porcelain border border-border-subtle p-8 space-y-4">
            <h2 className="text-eyebrow text-burgundy">Recommended Formats</h2>
            <ul className="space-y-2.5 text-base font-serif text-charcoal">
              {industry.recommendedProducts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="bg-porcelain border border-border-subtle p-8 space-y-4">
            <h2 className="text-eyebrow text-burgundy">Recommended Finishes</h2>
            <ul className="space-y-2.5 text-base font-serif text-charcoal">
              {industry.recommendedFinishes.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <Link
            href={`/get-quote?industry=${encodeURIComponent(industry.name)}`}
            className="inline-flex items-center gap-2 px-7 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider hover:bg-burgundy-hover transition-colors"
          >
            <span>Request Sector Quotation</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
