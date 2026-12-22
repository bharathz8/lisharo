"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useSyncExternalStore } from "react";
import { ShoppingBag, Menu, X, ArrowUpRight, User } from "lucide-react";
import { HEADER_NAV } from "@/config/navigation";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { useCartStore } from "@/store/cartStore";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const cartItems = useCartStore((s) => s.items);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalCount = mounted ? cartItems.length : 0;

  return (
    <header
      data-book={pathname === "/our-story" && !mobileOpen || undefined}
      data-immersive={((pathname === "/" && !scrolled) || pathname === "/our-story") && !mobileOpen || undefined}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-ivory/95 backdrop-blur-sm border-b border-border-subtle"
          : "bg-ivory/80 border-b border-border-subtle/60"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-18 flex items-center justify-between gap-6">
        {/* Left: LISHARO Wordmark */}
        <Link
          href="/"
          aria-label="LISHARO Home"
          className="py-2 focus-visible:outline-burgundy"
        >
          <BrandWordmark size="md" />
        </Link>

        {/* Centre: Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-9"
        >
          {HEADER_NAV.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`editorial-link font-display text-[13px] tracking-[0.08em] uppercase transition-colors duration-200 py-1 ${
                  isActive
                    ? "text-burgundy font-medium"
                    : "text-charcoal/85 hover:text-charcoal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Account, Shopping Bag & Get a Quote */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/account"
            aria-label="Customer Account"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 text-charcoal/80 hover:text-burgundy transition-colors"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping Bag${totalCount > 0 ? `, ${totalCount} items` : ""}`}
            className="relative inline-flex items-center justify-center w-9 h-9 text-charcoal/85 hover:text-burgundy transition-colors"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
            {totalCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-burgundy text-porcelain font-mono text-[10px] flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </Link>

          <Link
            href="/get-quote"
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 bg-burgundy text-porcelain font-display text-[12px] tracking-[0.1em] uppercase hover:bg-burgundy-hover transition-colors duration-200"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-charcoal hover:text-burgundy transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-ivory border-b border-border-subtle px-6 py-8">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
            {HEADER_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-charcoal hover:text-burgundy transition-colors py-1 border-b border-border-subtle/50"
              >
                {item.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 py-3 border border-charcoal/25 font-display text-xs uppercase tracking-widest text-charcoal"
              >
                <User className="w-4 h-4" strokeWidth={1.5} />
                Account
              </Link>
              <Link
                href="/get-quote"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 py-3 bg-burgundy text-porcelain font-display text-xs uppercase tracking-widest"
              >
                Get a Quote
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
