"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { PrintPlate } from "@/components/ui/PrintPlate";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  ArrowUpRight,
  Check,
  ZoomIn,
  Upload,
} from "lucide-react";
import type { ProductItem } from "@/content/products";
import { calculateProductPrice, formatINR } from "@/lib/pricing";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { BUSINESS_CONFIG } from "@/config/business";



export function ProductConfigurator({ product }: { product: ProductItem }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const { slugs: wishlistSlugs, toggle: toggleWishlist } = useWishlistStore();

  const [sizeId, setSizeId] = useState(product.specs.sizes[0]?.id ?? "");
  const [paperGsmId, setPaperGsmId] = useState(product.specs.paperGsm[0]?.id ?? "");
  const [paperTypeId, setPaperTypeId] = useState(product.specs.paperTypes[0]?.id ?? "");
  const [printingSide, setPrintingSide] = useState<"single" | "double">(
    product.specs.printingSides[0]?.id ?? "single"
  );
  const [colorModeId, setColorModeId] = useState(product.specs.colorModes[0]?.id ?? "");
  const [finishIds, setFinishIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(product.specs.quantities[0]?.quantity ?? 100);
  const [useCustomDimensions, setUseCustomDimensions] = useState(false);
  const [customWidthMm, setCustomWidthMm] = useState<number>(90);
  const [customHeightMm, setCustomHeightMm] = useState<number>(54);
  const [artworkName, setArtworkName] = useState<string>("");
  const [zoomed, setZoomed] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const isWishlisted = wishlistSlugs.includes(product.slug);

  const breakdown = useMemo(
    () =>
      calculateProductPrice(product, {
        sizeId,
        paperGsmId,
        paperTypeId,
        printingSide,
        colorModeId,
        finishIds,
        quantity,
        customWidthMm: useCustomDimensions ? customWidthMm : undefined,
        customHeightMm: useCustomDimensions ? customHeightMm : undefined,
      }),
    [
      product,
      sizeId,
      paperGsmId,
      paperTypeId,
      printingSide,
      colorModeId,
      finishIds,
      quantity,
      useCustomDimensions,
      customWidthMm,
      customHeightMm,
    ]
  );

  const toggleFinish = (id: string) => {
    setFinishIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (goToCheckout = false) => {
    const sizeLabel =
      useCustomDimensions
        ? `Custom (${customWidthMm} × ${customHeightMm} mm)`
        : product.specs.sizes.find((s) => s.id === sizeId)?.label ?? sizeId;

    const gsmLabel =
      product.specs.paperGsm.find((g) => g.id === paperGsmId)?.label ?? paperGsmId;
    const typeLabel =
      product.specs.paperTypes.find((t) => t.id === paperTypeId)?.label ?? paperTypeId;
    const colorLabel =
      product.specs.colorModes.find((c) => c.id === colorModeId)?.label ?? colorModeId;
    const finishLabels = finishIds.map(
      (fid) => product.specs.finishes.find((f) => f.id === fid)?.label ?? fid
    );

    addItem({
      id: `${product.slug}-${Date.now()}`,
      productSlug: product.slug,
      productName: product.name,
      categoryName: product.categoryName,
      quantity,
      unitPricePaise: breakdown.unitPricePaise,
      totalPricePaise: breakdown.subtotalPaise,
      configuration: {
        size: sizeLabel,
        paperGsm: gsmLabel,
        paperType: typeLabel,
        printingSides: printingSide,
        colorMode: colorLabel,
        finishes: finishLabels,
        customWidthMm: useCustomDimensions ? customWidthMm : undefined,
        customHeightMm: useCustomDimensions ? customHeightMm : undefined,
      },
      artworkFileName: artworkName || undefined,
    });

    if (goToCheckout) {
      router.push("/checkout");
    } else {
      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 2500);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left: Sticky Product Preview & Zoom */}
      <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
        <div className={zoomed ? "relative enlarged" : "relative"}>
          <PrintPlate name={product.categorySlug} caption="Sample preview" />
          <button type="button" onClick={() => setZoomed(z => !z)}
            aria-label={zoomed ? "Reset product zoom" : "Zoom product preview"}
            className="absolute right-4 top-4 rounded-full bg-ivory text-burgundy px-4 py-2 text-sm flex items-center gap-2">
            <ZoomIn size={16} />{zoomed ? "100%" : "Zoom"}
          </button>
        </div>
        <p className="text-sm text-burgundy">
          {product.specs.paperGsm.find(g => g.id === paperGsmId)?.label}
          {product.specs.finishes.filter(f => finishIds.includes(f.id)).map(f => " · " + f.label)}
        </p>
        <p className="text-sm">Lead time: {product.leadTimeDays}</p>
        <p className="text-xs font-mono text-muted">
          {BUSINESS_CONFIG.production.artworkReviewNote}
        </p>
      </div>

      {/* Right: Configurable Specification Engine */}
      <div className="lg:col-span-6 space-y-8">
        <div className="space-y-3 border-b border-border-subtle pb-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-eyebrow text-muted">{product.categoryName}</span>
            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
              className={`inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 border transition-colors ${
                isWishlisted
                  ? "border-burgundy text-burgundy bg-burgundy/5"
                  : "border-border-subtle text-muted hover:border-charcoal"
              }`}
            >
              <Heart
                className="w-3.5 h-3.5"
                fill={isWishlisted ? "currentColor" : "none"}
              />
              <span>{isWishlisted ? "Saved" : "Save"}</span>
            </button>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
            {product.name}
          </h1>
          <p className="text-base text-muted leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* 1. Size Selection */}
        <div className="space-y-3">
          <label className="text-eyebrow text-charcoal block">01 · Dimensions</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {product.specs.sizes.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSizeId(opt.id);
                  setUseCustomDimensions(false);
                }}
                className={`p-3.5 text-left border text-sm transition-colors ${
                  !useCustomDimensions && sizeId === opt.id
                    ? "border-burgundy bg-porcelain text-charcoal font-medium"
                    : "border-border-subtle bg-ivory/50 text-charcoal/80 hover:border-charcoal/40"
                }`}
              >
                {opt.label}
              </button>
            ))}
            {product.specs.allowCustomDimensions && (
              <button
                type="button"
                onClick={() => setUseCustomDimensions(true)}
                className={`p-3.5 text-left border text-sm transition-colors ${
                  useCustomDimensions
                    ? "border-burgundy bg-porcelain text-charcoal font-medium"
                    : "border-border-subtle bg-ivory/50 text-charcoal/80 hover:border-charcoal/40"
                }`}
              >
                Custom Dimensions (mm)
              </button>
            )}
          </div>
          {useCustomDimensions && (
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <label className="font-mono text-[11px] text-muted block mb-1">
                  Width (mm)
                </label>
                <input
                  type="number"
                  min={20}
                  max={1000}
                  value={customWidthMm}
                  onChange={(e) => setCustomWidthMm(Number(e.target.value) || 90)}
                  className="w-full px-3 py-2 bg-porcelain border border-border-subtle font-mono text-sm"
                />
              </div>
              <div>
                <label className="font-mono text-[11px] text-muted block mb-1">
                  Height (mm)
                </label>
                <input
                  type="number"
                  min={20}
                  max={1000}
                  value={customHeightMm}
                  onChange={(e) => setCustomHeightMm(Number(e.target.value) || 54)}
                  className="w-full px-3 py-2 bg-porcelain border border-border-subtle font-mono text-sm"
                />
              </div>
            </div>
          )}
        </div>

        {/* 2. Paper GSM & Stock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <label className="text-eyebrow text-charcoal block">02 · Paper GSM</label>
            <div className="space-y-2">
              {product.specs.paperGsm.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaperGsmId(opt.id)}
                  className={`w-full p-3 text-left border text-sm transition-colors ${
                    paperGsmId === opt.id
                      ? "border-burgundy bg-porcelain font-medium"
                      : "border-border-subtle bg-ivory/50 text-charcoal/80"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-eyebrow text-charcoal block">03 · Paper Type</label>
            <div className="space-y-2">
              {product.specs.paperTypes.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaperTypeId(opt.id)}
                  className={`w-full p-3 text-left border text-sm transition-colors ${
                    paperTypeId === opt.id
                      ? "border-burgundy bg-porcelain font-medium"
                      : "border-border-subtle bg-ivory/50 text-charcoal/80"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Sides & Colour */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <label className="text-eyebrow text-charcoal block">04 · Printing Sides</label>
            <div className="flex gap-2">
              {product.specs.printingSides.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPrintingSide(opt.id)}
                  className={`flex-1 p-3 border text-sm transition-colors ${
                    printingSide === opt.id
                      ? "border-burgundy bg-porcelain font-medium"
                      : "border-border-subtle bg-ivory/50 text-charcoal/80"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-eyebrow text-charcoal block">05 · Colour Mode</label>
            <select
              value={colorModeId}
              onChange={(e) => setColorModeId(e.target.value)}
              className="w-full p-3 bg-porcelain border border-border-subtle text-sm"
            >
              {product.specs.colorModes.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4. Finishing Options */}
        <div className="space-y-3">
          <label className="text-eyebrow text-charcoal block">
            06 · Tactile Finishing (Optional)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {product.specs.finishes.map((opt) => {
              const checked = finishIds.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleFinish(opt.id)}
                  className={`p-3.5 text-left border text-sm flex items-center justify-between transition-colors ${
                    checked
                      ? "border-burgundy bg-porcelain font-medium"
                      : "border-border-subtle bg-ivory/50 text-charcoal/80 hover:border-charcoal/40"
                  }`}
                >
                  <span>{opt.label}</span>
                  {checked && <Check className="w-4 h-4 text-burgundy" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Quantity */}
        <div className="space-y-3">
          <label className="text-eyebrow text-charcoal block">07 · Quantity</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {product.specs.quantities.map((tier) => (
              <button
                key={tier.quantity}
                type="button"
                onClick={() => setQuantity(tier.quantity)}
                className={`p-3 border text-center transition-colors ${
                  quantity === tier.quantity
                    ? "border-burgundy bg-porcelain font-medium"
                    : "border-border-subtle bg-ivory/50 text-charcoal/80"
                }`}
              >
                <span className="font-mono text-sm block">{tier.quantity}</span>
                {tier.discountPercent > 0 && (
                  <span className="font-mono text-[10px] text-burgundy">
                    Save {tier.discountPercent}%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 6. Optional Artwork Reference */}
        <div className="p-4 bg-porcelain border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-display text-xs uppercase tracking-wider text-charcoal">
              Artwork File (Optional at this step)
            </p>
            <p className="text-xs text-muted">
              {artworkName ? `Selected: ${artworkName}` : "You can upload print-ready files now or after checkout."}
            </p>
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 border border-border-subtle hover:border-charcoal cursor-pointer text-xs font-display uppercase tracking-wider">
            <Upload className="w-3.5 h-3.5" />
            <span>Attach File</span>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff,.ai,.psd,.cdr"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setArtworkName(file.name);
              }}
            />
          </label>
        </div>

        {/* Pricing & Action Bar */}
        <div className="p-6 sm:p-8 bg-porcelain border border-border-subtle space-y-5">
          {breakdown.canOrderOnline ? (
            <>
              <div className="flex items-baseline justify-between border-b border-border-subtle pb-4">
                <div>
                  <span className="font-mono text-[11px] text-muted uppercase block">
                    Estimated Total (incl. {BUSINESS_CONFIG.tax.label})
                  </span>
                  <span className="font-serif text-4xl text-charcoal">
                    {formatINR(breakdown.totalPaise)}
                  </span>
                </div>
                <div className="text-right font-mono text-xs text-muted">
                  <div>{formatINR(breakdown.unitPricePaise)} / unit</div>
                  <div>Demo Pricing Mode</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAddToCart(false)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-[0.12em] hover:bg-burgundy-hover transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{addedFeedback ? "Added to Bag" : "Add to Bag"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-charcoal text-porcelain font-display text-xs uppercase tracking-[0.12em] hover:bg-burgundy transition-colors"
                >
                  <span>Buy Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-center">
                <Link
                  href={`/get-quote?product=${product.slug}`}
                  className="font-mono text-xs text-muted hover:text-burgundy underline underline-offset-4"
                >
                  Need custom Pantone inks or bulk offset pricing? Request a Custom Quote
                </Link>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <p className="font-mono text-xs text-burgundy uppercase tracking-wider">
                Bespoke Specification · Quotation Required
              </p>
              <p className="text-sm text-muted leading-relaxed">
                This product uses custom structural dielines and material pricing.
                Submit your specifications for an exact Bengaluru studio quotation.
              </p>
              <Link
                href={`/get-quote?product=${product.slug}&qty=${quantity}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-burgundy text-porcelain font-display text-xs uppercase tracking-[0.12em] hover:bg-burgundy-hover transition-colors"
              >
                <span>Request Custom Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

