import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { demoStore } from "@/lib/demoStore";

const QuoteSchema = z.object({
  name: z.string().min(2),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(7),
  productType: z.string().min(2),
  quantity: z.number().int().positive(),
  dimensions: z.string().optional(),
  finishes: z.string().optional(),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = QuoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid quote fields", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const quoteNumber = `QT-${new Date().getFullYear()}-${String(
      demoStore.quotes.length + 201
    )}`;

    demoStore.quotes.unshift({
      quoteNumber,
      ...parsed.data,
      status: "New",
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ quoteNumber, status: "New" }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save quote request" },
      { status: 500 }
    );
  }
}
