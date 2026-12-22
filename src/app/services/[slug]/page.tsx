import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/content/services";
import { ArrowUpRight } from "lucide-react";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return { title: service.name, description: service.shortDescription };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-charcoal">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-charcoal">Services</Link>
          <span>/</span>
          <span className="text-charcoal">{service.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-mono text-xs text-burgundy">{service.code}</span>
            <h1 className="text-section-fluid text-charcoal">{service.name}</h1>
            <p className="text-lg text-charcoal/85 leading-relaxed">
              {service.description}
            </p>
            <div className="pt-4">
              <Link
                href={`/get-quote?service=${encodeURIComponent(service.name)}`}
                className="inline-flex items-center gap-2 px-7 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-[0.14em] hover:bg-burgundy-hover transition-colors"
              >
                <span>Request a Quote for {service.name}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-porcelain border border-border-subtle p-8 space-y-6">
            <div>
              <h2 className="text-eyebrow text-muted mb-3">Technical Capabilities</h2>
              <ul className="space-y-2.5 text-sm text-charcoal">
                {service.technicalNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-burgundy mt-2 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-border-subtle">
              <h2 className="text-eyebrow text-muted mb-3">Common Applications</h2>
              <div className="flex flex-wrap gap-2">
                {service.applications.map((app) => (
                  <span
                    key={app}
                    className="px-3 py-1 bg-ivory border border-border-subtle font-mono text-xs text-charcoal"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-border-subtle font-mono text-xs text-muted">
              Typical Lead Time: <span className="text-charcoal">{service.leadTime}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

