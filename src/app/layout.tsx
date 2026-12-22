import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import {
  Cormorant_Garamond,
  Manrope,
  DM_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import "./atelier.css";
import { BRAND } from "@/config/brand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: BRAND.colors.warmIvory,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline} | Bengaluru`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "LISHARO is a precision printing, luxury packaging, and print production studio in Bengaluru, India. From bespoke stationery to commercial offset and custom packaging.",
  keywords: [
    "LISHARO",
    "luxury printing Bengaluru",
    "custom packaging Bengaluru",
    "gold foil business cards India",
    "commercial offset printing Karnataka",
    "bespoke stationery studio",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "From the first idea to the final finish, we bring your vision to life through precision printing and thoughtful craftsmanship in Bengaluru.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-ivory text-charcoal selection:bg-burgundy selection:text-porcelain"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-burgundy focus:text-porcelain focus:px-4 focus:py-2 focus:text-sm focus:font-display"
        >
          Skip to main content
        </a>
        <Suspense fallback={null}>
          <SmoothScrollProvider />
        </Suspense>
        <Suspense fallback={<header className="h-18 bg-ivory border-b border-border-subtle" />}>
          <SiteHeader />
        </Suspense>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
