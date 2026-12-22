"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, LogOut } from "lucide-react";

export default function AccountPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, mode: "customer" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sign in failed");
      setUser(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  };

  return (
    <div className="bg-ivory min-h-screen pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-3 border-b border-border-subtle pb-6">
          <p className="text-eyebrow text-muted">CUSTOMER PORTAL</p>
          <h1 className="text-section-fluid text-charcoal">Your Account</h1>
        </div>

        {!user ? (
          <div className="bg-porcelain border border-border-subtle p-8 sm:p-10 max-w-lg space-y-6">
            <h2 className="font-serif text-3xl text-charcoal">Sign In</h2>
            <p className="text-sm text-muted">
              Access your order history, artwork approvals, and saved print specifications.
            </p>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-eyebrow text-muted block mb-1">Email</label>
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
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-ivory border border-border-subtle text-sm"
                />
              </div>
              {error && <p className="font-mono text-xs text-burgundy">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-burgundy text-porcelain font-display text-xs uppercase tracking-wider hover:bg-burgundy-hover transition-colors"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-porcelain border border-border-subtle p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-muted uppercase">Signed in as</p>
                <h2 className="font-serif text-3xl text-charcoal">{user.name}</h2>
                <p className="text-sm text-muted">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 border border-border-subtle font-mono text-xs hover:border-charcoal"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Link
                href="/account/orders"
                className="bg-porcelain border border-border-subtle hover:border-charcoal p-7 flex items-center justify-between"
              >
                <div>
                  <h3 className="font-serif text-2xl text-charcoal">Order History</h3>
                  <p className="text-sm text-muted mt-1">Track production & dispatch</p>
                </div>
                <ArrowUpRight className="w-5 h-5" />
              </Link>
              <Link
                href="/wishlist"
                className="bg-porcelain border border-border-subtle hover:border-charcoal p-7 flex items-center justify-between"
              >
                <div>
                  <h3 className="font-serif text-2xl text-charcoal">Saved Products</h3>
                  <p className="text-sm text-muted mt-1">View your shortlisted formats</p>
                </div>
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
