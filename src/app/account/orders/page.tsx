import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { demoStore } from "@/lib/demoStore";
import { formatINR } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Order History",
  robots: { index: false, follow: false },
};

function OrdersList() {
  const orders = demoStore.orders;

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Link
          key={order.orderNumber}
          href={`/account/orders/${encodeURIComponent(order.orderNumber)}`}
          className="block bg-porcelain border border-border-subtle hover:border-charcoal p-6 sm:p-8 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs text-burgundy">
                {order.orderNumber}
              </span>
              <h2 className="font-serif text-2xl text-charcoal">
                {order.items.map((i) => i.productName).join(", ")}
              </h2>
              <p className="font-mono text-xs text-muted">
                Status: {order.status} · {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-serif text-2xl text-charcoal">
                {formatINR(order.totalPaise)}
              </span>
              <ArrowUpRight className="w-4 h-4 text-muted" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function AccountOrdersPage() {
  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-2 border-b border-border-subtle pb-6">
          <p className="text-eyebrow text-muted">CUSTOMER PORTAL</p>
          <h1 className="text-section-fluid text-charcoal">Order History</h1>
        </div>
        <Suspense fallback={<p className="font-mono text-xs text-muted">Loading orders...</p>}>
          <OrdersList />
        </Suspense>
      </div>
    </div>
  );
}
