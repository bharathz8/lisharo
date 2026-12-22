import { describe, it, expect } from "vitest";
import { getProductBySlug } from "@/content/products";
import {
  calculateProductPrice,
  calculateShippingPaise,
  formatINR,
} from "@/lib/pricing";

describe("LISHARO Pricing Engine", () => {
  it("calculates deterministic paise pricing for Signature Foil Business Cards", () => {
    const product = getProductBySlug("signature-foil-business-cards");
    expect(product).toBeDefined();
    if (!product) return;

    const result = calculateProductPrice(product, {
      sizeId: "standard-90x54",
      paperGsmId: "400gsm",
      paperTypeId: "velvet-matte",
      printingSide: "single",
      colorModeId: "cmyk",
      finishIds: [],
      quantity: 100,
    });

    expect(result.canOrderOnline).toBe(true);
    expect(result.basePaise).toBe(240000);
    expect(result.setupPaise).toBe(45000);
    expect(result.subtotalPaise).toBe(285000);
    expect(result.taxPaise).toBe(Math.round(285000 * 0.18));
    expect(result.totalPaise).toBe(result.subtotalPaise + result.taxPaise);
  });

  it("applies quantity discount and double-sided multiplier accurately", () => {
    const product = getProductBySlug("signature-foil-business-cards");
    expect(product).toBeDefined();
    if (!product) return;

    const result = calculateProductPrice(product, {
      sizeId: "standard-90x54",
      paperGsmId: "600gsm",
      paperTypeId: "uncoated-cotton",
      printingSide: "double",
      colorModeId: "cmyk",
      finishIds: ["gold-foil"],
      quantity: 500,
    });

    expect(result.quantityDiscountPaise).toBeGreaterThan(0);
    expect(result.finishingPaise).toBeGreaterThan(0);
    expect(result.printingPaise).toBeGreaterThan(0);
  });

  it("marks bespoke unapproved products as Quote-only (canOrderOnline = false)", () => {
    const product = getProductBySlug("rigid-magnetic-packaging-box");
    expect(product).toBeDefined();
    if (!product) return;

    const result = calculateProductPrice(product, {
      sizeId: "compact-200",
      paperGsmId: "1200gsm",
      paperTypeId: "buckram-linen",
      printingSide: "single",
      colorModeId: "pantone-1",
      finishIds: [],
      quantity: 50,
    });

    expect(result.canOrderOnline).toBe(false);
  });

  it("calculates free standard shipping above threshold and express rate", () => {
    expect(calculateShippingPaise(600000, "standard")).toBe(0);
    expect(calculateShippingPaise(200000, "standard")).toBe(25000);
    expect(calculateShippingPaise(600000, "express")).toBe(60000);
  });

  it("formats paise as INR currency", () => {
    expect(formatINR(240000)).toContain("2,400");
  });
});
