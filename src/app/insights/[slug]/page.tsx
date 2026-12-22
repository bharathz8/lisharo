import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INSIGHTS, getInsightBySlug } from "@/content/insights";

export async function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <article className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-10">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-charcoal">Home</Link>
          <span>/</span>
          <Link href="/insights" className="hover:text-charcoal">Insights</Link>
        </nav>

        <header className="space-y-4 border-b border-border-subtle pb-8">
          <div className="font-mono text-xs text-burgundy uppercase tracking-widest">
            {article.category} · {article.readTime} · {article.publishedAt}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal leading-tight">
            {article.title}
          </h1>
          <p className="text-lg text-muted leading-relaxed">{article.excerpt}</p>
        </header>

        <div className="space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                {sec.heading}
              </h2>
              <p className="text-base text-charcoal/85 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
