import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/content/products";
import { ProductConfigurator } from "@/components/products/ProductConfigurator";
import { ArrowUpRight } from "lucide-react";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — ${product.categoryName}`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.categorySlug === product.categorySlug
  ).concat(PRODUCTS.filter((p) => p.slug !== product.slug)).slice(0, 3);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.categoryName,
    brand: { "@type": "Brand", name: "LISHARO" },
  };

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-charcoal">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-charcoal">
            Products
          </Link>
          <span>/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>

        <ProductConfigurator product={product} />

        {/* Related Products */}
        <section className="pt-16 border-t border-border-subtle space-y-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Complementary Print Formats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/products/${rel.slug}`}
                className="group p-6 bg-porcelain border border-border-subtle hover:border-charcoal transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {rel.categoryName}
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-burgundy mt-1">
                    {rel.name}
                  </h3>
                  <p className="text-sm text-muted mt-2">{rel.shortDescription}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-charcoal">
                  Configure <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
