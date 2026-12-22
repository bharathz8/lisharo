import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { demoStore } from "@/lib/demoStore";
import { formatINR } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Order Tracking",
  robots: { index: false, follow: false },
};

const WORKFLOW_STAGES = [
  "Pending",
  "Payment Confirmed",
  "Artwork Review",
  "Awaiting Customer Approval",
  "Approved",
  "In Production",
  "Quality Check",
  "Dispatched",
  "Delivered",
];

async function OrderDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = demoStore.orders.find((o) => o.orderNumber === decodeURIComponent(id));

  if (!order) {
    return (
      <div className="bg-porcelain border border-border-subtle p-10 text-center space-y-4">
        <h1 className="font-serif text-3xl text-charcoal">Order not found</h1>
        <Link href="/account/orders" className="underline font-mono text-xs">
          Return to Order History
        </Link>
      </div>
    );
  }

  const currentIdx = WORKFLOW_STAGES.indexOf(order.status);

  return (
    <div className="space-y-10">
      <div className="border-b border-border-subtle pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-burgundy">{order.orderNumber}</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mt-1">
            Order Tracking
          </h1>
        </div>
        <span className="px-4 py-2 bg-porcelain border border-burgundy font-mono text-xs text-burgundy">
          {order.status}
        </span>
      </div>

      {/* Production Timeline */}
      <div className="bg-porcelain border border-border-subtle p-8 space-y-4">
        <h2 className="text-eyebrow text-muted">PRODUCTION WORKFLOW</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const reached = currentIdx >= idx;
            return (
              <div
                key={stage}
                className={`p-3 border font-mono text-xs ${
                  reached
                    ? "border-burgundy bg-ivory text-charcoal"
                    : "border-border-subtle text-muted/60"
                }`}
              >
                {String(idx + 1).padStart(2, "0")} · {stage}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-porcelain border border-border-subtle p-8 space-y-4">
        <h2 className="font-serif text-2xl text-charcoal">Order Items</h2>
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between py-2 border-b border-border-subtle text-sm">
            <span>
              {item.productName} × {item.quantity}
            </span>
            <span className="font-mono">{formatINR(item.totalPricePaise)}</span>
          </div>
        ))}
        <div className="flex justify-between pt-2 font-medium">
          <span>Total (incl. GST & Shipping)</span>
          <span className="font-serif text-2xl">{formatINR(order.totalPaise)}</span>
        </div>
      </div>
    </div>
  );
}

export default function OrderTrackingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Suspense fallback={<p className="font-mono text-xs">Loading order details...</p>}>
          <OrderDetailContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
