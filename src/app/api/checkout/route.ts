import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getProductBySlug } from "@/content/products";
import { calculateProductPrice, calculateShippingPaise } from "@/lib/pricing";
import { BUSINESS_CONFIG } from "@/config/business";
import { demoStore } from "@/lib/demoStore";

const CheckoutSchema = z.object({
  idempotencyKey: z.string().min(6),
  customer: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(7),
    gstin: z.string().optional(),
  }),
  shippingAddress: z.object({
    addressLine1: z.string().min(3),
    city: z.string().min(2),
    state: z.string().min(2),
    postalCode: z.string().regex(/^[0-9]{6}$/, "Invalid 6-digit PIN code"),
  }),
  shippingMethod: z.enum(["standard", "express"]),
  artworkConfirmed: z.boolean().refine((v) => v === true),
  items: z
    .array(
      z.object({
        productSlug: z.string(),
        quantity: z.number().int().positive(),
        configuration: z.object({
          size: z.string(),
          paperGsm: z.string(),
          paperType: z.string(),
          printingSides: z.enum(["single", "double"]),
          colorMode: z.string(),
          finishes: z.array(z.string()),
          customWidthMm: z.number().optional(),
          customHeightMm: z.number().optional(),
        }),
      })
    )
    .min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = CheckoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid checkout data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Idempotency check: return existing order if key already processed
    const existing = demoStore.orders.find(
      (o) => o.idempotencyKey === data.idempotencyKey
    );
    if (existing) {
      return NextResponse.json({
        orderNumber: existing.orderNumber,
        totalPaise: existing.totalPaise,
        mode: "idempotent-replay",
      });
    }

    // Server-side authoritative price recalculation (never trust client totals)
    let subtotalPaise = 0;
    const verifiedItems: Array<{
      productSlug: string;
      productName: string;
      quantity: number;
      totalPricePaise: number;
    }> = [];

    for (const item of data.items) {
      const product = getProductBySlug(item.productSlug);
      if (!product) {
        return NextResponse.json(
          { error: `Unknown product: ${item.productSlug}` },
          { status: 400 }
        );
      }

      const sizeOpt = product.specs.sizes.find(
        (s) => s.label === item.configuration.size
      );
      const gsmOpt = product.specs.paperGsm.find(
        (g) => g.label === item.configuration.paperGsm
      );
      const typeOpt = product.specs.paperTypes.find(
        (t) => t.label === item.configuration.paperType
      );
      const colorOpt = product.specs.colorModes.find(
        (c) => c.label === item.configuration.colorMode
      );
      const finishIds = item.configuration.finishes
        .map((lbl) => product.specs.finishes.find((f) => f.label === lbl)?.id)
        .filter(Boolean) as string[];

      const breakdown = calculateProductPrice(product, {
        sizeId: sizeOpt?.id ?? product.specs.sizes[0]?.id ?? "",
        paperGsmId: gsmOpt?.id ?? product.specs.paperGsm[0]?.id ?? "",
        paperTypeId: typeOpt?.id ?? product.specs.paperTypes[0]?.id ?? "",
        printingSide: item.configuration.printingSides,
        colorModeId: colorOpt?.id ?? product.specs.colorModes[0]?.id ?? "",
        finishIds,
        quantity: item.quantity,
        customWidthMm: item.configuration.customWidthMm,
        customHeightMm: item.configuration.customHeightMm,
      });

      if (!breakdown.canOrderOnline) {
        return NextResponse.json(
          {
            error: `${product.name} requires a custom quotation instead of online checkout.`,
          },
          { status: 400 }
        );
      }

      subtotalPaise += breakdown.subtotalPaise;
      verifiedItems.push({
        productSlug: product.slug,
        productName: product.name,
        quantity: item.quantity,
        totalPricePaise: breakdown.subtotalPaise,
      });
    }

    const taxPaise = Math.round(
      subtotalPaise * (BUSINESS_CONFIG.tax.gstRatePercent / 100)
    );
    const shippingPaise = calculateShippingPaise(
      subtotalPaise,
      data.shippingMethod
    );
    const totalPaise = subtotalPaise + taxPaise + shippingPaise;

    const orderNumber = `LSH-${new Date().getFullYear()}-${String(
      demoStore.orders.length + 1001
    )}`;

    demoStore.orders.unshift({
      orderNumber,
      idempotencyKey: data.idempotencyKey,
      customerName: data.customer.fullName,
      customerEmail: data.customer.email,
      customerPhone: data.customer.phone,
      shippingAddress: data.shippingAddress,
      shippingMethod: data.shippingMethod,
      status: "Payment Confirmed",
      subtotalPaise,
      taxPaise,
      shippingPaise,
      totalPaise,
      items: verifiedItems,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      orderNumber,
      subtotalPaise,
      taxPaise,
      shippingPaise,
      totalPaise,
      paymentMode: "razorpay-test-mode",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process checkout" },
      { status: 500 }
    );
  }
}
