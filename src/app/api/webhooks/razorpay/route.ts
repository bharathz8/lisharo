import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { demoStore } from "@/lib/demoStore";

/**
 * Razorpay Webhook Handler (Test & Production Boundary)
 * Verifies X-Razorpay-Signature via HMAC-SHA256 and enforces idempotency.
 */
export async function POST(req: NextRequest) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json(
      { error: "RAZORPAY_WEBHOOK_SECRET not configured" },
      { status: 503 }
    );
  }

  const signature = req.headers.get("x-razorpay-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 401 });
  }

  const rawBody = await req.text();
  const expectedSignature = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSignature);
  if (
    sigBuf.length !== expBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expBuf)
  ) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody);
    const orderNumber = event?.payload?.payment?.entity?.notes?.orderNumber;
    if (orderNumber) {
      const order = demoStore.orders.find((o) => o.orderNumber === orderNumber);
      if (order && order.status === "Pending") {
        order.status = "Payment Confirmed";
      }
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Malformed payload" }, { status: 400 });
  }
}
