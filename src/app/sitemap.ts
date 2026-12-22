import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/content/products";
import { SERVICES } from "@/content/services";
import { PORTFOLIO_PROJECTS } from "@/content/portfolio";
import { INDUSTRIES } from "@/content/industries";
import { INSIGHTS } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes = [
    "",
    "/our-story",
    "/about",
    "/products",
    "/services",
    "/portfolio",
    "/infrastructure",
    "/industries",
    "/corporate",
    "/get-quote",
    "/upload-artwork",
    "/insights",
    "/faq",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const dynamicRoutes = [
    ...PRODUCTS.map((p) => `/products/${p.slug}`),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...PORTFOLIO_PROJECTS.map((p) => `/portfolio/${p.slug}`),
    ...INDUSTRIES.map((i) => `/industries/${i.slug}`),
    ...INSIGHTS.map((a) => `/insights/${a.slug}`),
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
