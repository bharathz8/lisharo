import Link from "next/link";
import { Suspense } from "react";
import { Check, ArrowUpRight } from "lucide-react";

async function OrderSuccessContent({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const params = await searchParams;
  const orderNumber = params.order || "LSH-DEMO-0001";

  return (
    <div className="max-w-2xl mx-auto bg-porcelain border border-border-subtle p-10 sm:p-14 text-center space-y-6">
      <div className="w-12 h-12 rounded-full bg-burgundy text-porcelain flex items-center justify-center mx-auto">
        <Check className="w-6 h-6" />
      </div>
      <p className="text-eyebrow text-muted">ORDER CONFIRMED · TEST MODE</p>
      <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
        Thank you for your commission.
      </h1>
      <p className="font-mono text-sm text-burgundy">Order Reference: {orderNumber}</p>
      <p className="text-sm text-muted leading-relaxed">
        Your order has entered our Bengaluru pre-press queue. You can upload
        additional artwork or track production milestones from your customer account.
      </p>
      <div className="flex flex-wrap justify-center gap-4 pt-4">
        <Link
          href={`/account/orders/${encodeURIComponent(orderNumber)}`}
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider"
        >
          Track Order <ArrowUpRight className="w-4 h-4" />
        </Link>
        <Link
          href="/upload-artwork"
          className="inline-flex items-center gap-2 px-6 py-3.5 border border-charcoal text-charcoal font-display text-xs uppercase tracking-wider"
        >
          Upload Artwork
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  return (
    <div className="bg-ivory min-h-screen pt-32 pb-24 px-5">
      <Suspense fallback={<div className="text-center font-mono text-xs">Loading confirmation...</div>}>
        <OrderSuccessContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
