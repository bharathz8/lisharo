"use client";

import { useState, useEffect, useCallback } from "react";
import { Shield, LogOut } from "lucide-react";
import type {
  StoredOrder,
  StoredQuote,
  StoredEnquiry,
  StoredArtwork,
  StoredAuditLog,
  OrderStatus,
} from "@/lib/demoStore";
import { formatINR } from "@/lib/pricing";

const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Payment Confirmed",
  "Artwork Review",
  "Awaiting Customer Approval",
  "Approved",
  "In Production",
  "Quality Check",
  "Dispatched",
  "Delivered",
  "Cancelled",
  "Refunded",
];

export default function AdminDashboardPage() {
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<"orders" | "quotes" | "artwork" | "enquiries" | "audit">("orders");
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [quotes, setQuotes] = useState<StoredQuote[]>([]);
  const [artworks, setArtworks] = useState<StoredArtwork[]>([]);
  const [enquiries, setEnquiries] = useState<StoredEnquiry[]>([]);
  const [auditLogs, setAuditLogs] = useState<StoredAuditLog[]>([]);

  const loadOverview = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 403) {
        setAuthorized(false);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders || []);
        setQuotes(data.quotes || []);
        setArtworks(data.artworks || []);
        setEnquiries(data.enquiries || []);
        setAuditLogs(data.auditLogs || []);
        setAuthorized(true);
      }
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, mode: "admin" }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || "Authorization failed");
      return;
    }
    await loadOverview();
  };

  const handleStatusChange = async (orderNumber: string, status: OrderStatus) => {
    const res = await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderNumber, status }),
    });
    if (res.ok) {
      await loadOverview();
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthorized(false);
  };

  if (checking) {
    return (
      <div className="bg-ivory min-h-screen pt-32 px-5 text-center font-mono text-xs text-muted">
        Verifying administrative session...
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="bg-ivory min-h-screen pt-32 pb-24 px-5">
        <div className="max-w-md mx-auto bg-porcelain border border-border-subtle p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 text-burgundy">
            <Shield className="w-5 h-5" />
            <span className="text-eyebrow">PROTECTED ADMINISTRATION</span>
          </div>
          <h1 className="font-serif text-3xl text-charcoal">Studio Admin Sign In</h1>
          <p className="text-xs text-muted leading-relaxed">
            Server-side role-based access control is enforced. In local development,
            configure <code>DEV_ADMIN_EMAIL</code> and{" "}
            <code>DEV_ADMIN_PASSWORD</code> in <code>.env.local</code>.
          </p>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="text-eyebrow text-muted block mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
              />
            </div>
            <div>
              <label className="text-eyebrow text-muted block mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
              />
            </div>
            {authError && <p className="font-mono text-xs text-burgundy">{authError}</p>}
            <button
              type="submit"
              className="w-full py-3.5 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider"
            >
              Authenticate
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-subtle pb-6">
          <div>
            <p className="text-eyebrow text-burgundy">LISHARO ADMINISTRATION</p>
            <h1 className="font-serif text-4xl text-charcoal">Operations Dashboard</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 border border-border-subtle font-mono text-xs hover:border-charcoal"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-porcelain border border-border-subtle p-5">
            <span className="font-mono text-[10px] text-muted uppercase">Orders</span>
            <p className="font-serif text-3xl text-charcoal mt-1">{orders.length}</p>
          </div>
          <div className="bg-porcelain border border-border-subtle p-5">
            <span className="font-mono text-[10px] text-muted uppercase">Quotes</span>
            <p className="font-serif text-3xl text-charcoal mt-1">{quotes.length}</p>
          </div>
          <div className="bg-porcelain border border-border-subtle p-5">
            <span className="font-mono text-[10px] text-muted uppercase">Artwork Files</span>
            <p className="font-serif text-3xl text-charcoal mt-1">{artworks.length}</p>
          </div>
          <div className="bg-porcelain border border-border-subtle p-5">
            <span className="font-mono text-[10px] text-muted uppercase">Enquiries</span>
            <p className="font-serif text-3xl text-charcoal mt-1">{enquiries.length}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-border-subtle pb-4">
          {(["orders", "quotes", "artwork", "enquiries", "audit"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-4 py-2 font-display text-xs uppercase tracking-wider border ${
                tab === t
                  ? "bg-burgundy text-porcelain border-burgundy"
                  : "bg-porcelain text-charcoal border-border-subtle"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Views */}
        {tab === "orders" && (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.orderNumber}
                className="bg-porcelain border border-border-subtle p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-xs text-burgundy">{order.orderNumber}</span>
                  <h2 className="font-serif text-2xl text-charcoal">{order.customerName}</h2>
                  <p className="font-mono text-xs text-muted">
                    {order.customerEmail} · {formatINR(order.totalPaise)}
                  </p>
                </div>
                <select
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(order.orderNumber, e.target.value as OrderStatus)
                  }
                  aria-label={`Update status for ${order.orderNumber}`}
                  className="px-3.5 py-2 bg-ivory border border-border-subtle font-mono text-xs"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}

        {tab === "quotes" && (
          <div className="space-y-4">
            {quotes.length === 0 ? (
              <p className="font-mono text-xs text-muted">No quote requests yet.</p>
            ) : (
              quotes.map((q) => (
                <div key={q.quoteNumber} className="bg-porcelain border border-border-subtle p-6 space-y-1">
                  <span className="font-mono text-xs text-burgundy">{q.quoteNumber}</span>
                  <h2 className="font-serif text-2xl">{q.productType} ({q.quantity} units)</h2>
                  <p className="text-sm text-muted">{q.name} · {q.email} · {q.phone}</p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "artwork" && (
          <div className="space-y-4">
            {artworks.length === 0 ? (
              <p className="font-mono text-xs text-muted">No artwork files uploaded yet.</p>
            ) : (
              artworks.map((a) => (
                <div key={a.fileKey} className="bg-porcelain border border-border-subtle p-6 flex justify-between">
                  <div>
                    <p className="font-display text-sm">{a.fileName}</p>
                    <p className="font-mono text-xs text-muted">{a.fileKey}</p>
                  </div>
                  <span className="font-mono text-xs text-burgundy">{a.scanStatus}</span>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "enquiries" && (
          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <p className="font-mono text-xs text-muted">No customer enquiries yet.</p>
            ) : (
              enquiries.map((e) => (
                <div key={e.id} className="bg-porcelain border border-border-subtle p-6 space-y-2">
                  <h2 className="font-serif text-2xl">{e.subject}</h2>
                  <p className="font-mono text-xs text-muted">{e.name} ({e.email})</p>
                  <p className="text-sm text-charcoal/85">{e.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "audit" && (
          <div className="space-y-3">
            {auditLogs.length === 0 ? (
              <p className="font-mono text-xs text-muted">No audit events recorded yet.</p>
            ) : (
              auditLogs.map((log) => (
                <div key={log.id} className="bg-porcelain border border-border-subtle p-4 font-mono text-xs flex justify-between">
                  <span>{log.actorEmail} — {log.action} ({log.target})</span>
                  <span className="text-muted">{new Date(log.createdAt).toLocaleString()}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
