import { BUSINESS_CONFIG } from "@/config/business";
import { BRAND } from "@/config/brand";
import type { ProductItem } from "@/content/products";

export interface SelectedProductSpecs {
  sizeId: string;
  paperGsmId: string;
  paperTypeId: string;
  printingSide: "single" | "double";
  colorModeId: string;
  finishIds: string[];
  quantity: number;
  customWidthMm?: number;
  customHeightMm?: number;
}

export interface PriceBreakdownPaise {
  canOrderOnline: boolean;
  basePaise: number;
  materialPaise: number;
  printingPaise: number;
  finishingPaise: number;
  setupPaise: number;
  quantityDiscountPaise: number;
  subtotalPaise: number;
  taxPaise: number;
  totalPaise: number;
  unitPricePaise: number;
}

export function formatINR(paise: number): string {
  const rupees = paise / 100;
  return new Intl.NumberFormat(BUSINESS_CONFIG.currency.locale, {
    style: "currency",
    currency: BUSINESS_CONFIG.currency.code,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rupees);
}

/**
 * Deterministic server-authoritative pricing engine in integer paise.
 */
export function calculateProductPrice(
  product: ProductItem,
  selection: SelectedProductSpecs
): PriceBreakdownPaise {
  const canOrderOnline =
    product.hasApprovedPricing && BRAND.isDemoPricingEnabled;

  const sizeOpt =
    product.specs.sizes.find((s) => s.id === selection.sizeId) ??
    product.specs.sizes[0];
  const gsmOpt =
    product.specs.paperGsm.find((g) => g.id === selection.paperGsmId) ??
    product.specs.paperGsm[0];
  const typeOpt =
    product.specs.paperTypes.find((t) => t.id === selection.paperTypeId) ??
    product.specs.paperTypes[0];
  const sideOpt =
    product.specs.printingSides.find((s) => s.id === selection.printingSide) ??
    product.specs.printingSides[0];
  const colorOpt =
    product.specs.colorModes.find((c) => c.id === selection.colorModeId) ??
    product.specs.colorModes[0];
  const qtyTier =
    product.specs.quantities.find((q) => q.quantity === selection.quantity) ??
    product.specs.quantities[0];

  const baseQty = product.specs.quantities[0]?.quantity || 100;
  const qtyScale = selection.quantity / baseQty;

  // Custom dimension multiplier (capped safely between 0.8x and 3.0x)
  let dimensionMultiplier = 1;
  if (
    product.specs.allowCustomDimensions &&
    selection.customWidthMm &&
    selection.customHeightMm &&
    selection.customWidthMm > 0 &&
    selection.customHeightMm > 0
  ) {
    const areaSqMm = selection.customWidthMm * selection.customHeightMm;
    const standardAreaSqMm = 90 * 54; // baseline reference
    dimensionMultiplier = Math.max(
      0.85,
      Math.min(3.0, Math.sqrt(areaSqMm / standardAreaSqMm))
    );
  }

  const basePaise = Math.round(
    (product.basePricePaise + (sizeOpt?.priceDeltaPaise ?? 0)) *
      qtyScale *
      dimensionMultiplier
  );

  const materialPaise = Math.round(
    ((gsmOpt?.priceDeltaPaise ?? 0) + (typeOpt?.priceDeltaPaise ?? 0)) * qtyScale
  );

  const printingPaise = Math.round(
    basePaise * ((sideOpt?.multiplier ?? 1) - 1) +
      (colorOpt?.priceDeltaPaise ?? 0) * qtyScale
  );

  const finishingPaise = Math.round(
    selection.finishIds.reduce((acc, fid) => {
      const f = product.specs.finishes.find((opt) => opt.id === fid);
      return acc + (f ? f.priceDeltaPaise : 0);
    }, 0) * qtyScale
  );

  const setupPaise = product.specs.setupChargePaise;

  const grossBeforeDiscount =
    basePaise + materialPaise + printingPaise + finishingPaise;

  const discountRate = (qtyTier?.discountPercent ?? 0) / 100;
  const quantityDiscountPaise = Math.round(grossBeforeDiscount * discountRate);

  const subtotalPaise =
    grossBeforeDiscount - quantityDiscountPaise + setupPaise;

  const taxPaise = Math.round(
    subtotalPaise * (BUSINESS_CONFIG.tax.gstRatePercent / 100)
  );
  const totalPaise = subtotalPaise + taxPaise;
  const unitPricePaise = Math.round(subtotalPaise / Math.max(1, selection.quantity));

  return {
    canOrderOnline,
    basePaise,
    materialPaise,
    printingPaise,
    finishingPaise,
    setupPaise,
    quantityDiscountPaise,
    subtotalPaise,
    taxPaise,
    totalPaise,
    unitPricePaise,
  };
}

export function calculateShippingPaise(
  subtotalPaise: number,
  method: "standard" | "express"
): number {
  if (method === "express") {
    return BUSINESS_CONFIG.shipping.expressRatePaise;
  }
  return subtotalPaise >= BUSINESS_CONFIG.shipping.freeShippingThresholdPaise
    ? 0
    : BUSINESS_CONFIG.shipping.standardRatePaise;
}

