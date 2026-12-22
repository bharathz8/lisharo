import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { demoStore, type OrderStatus } from "@/lib/demoStore";

export async function GET() {
  const session = await getSession();
  if (!session || (session.role !== "ADMIN" && session.role !== "STAFF")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  return NextResponse.json({
    orders: demoStore.orders,
    quotes: demoStore.quotes,
    enquiries: demoStore.enquiries,
    artworks: demoStore.artworks,
    auditLogs: demoStore.auditLogs,
  });
}

export async function PATCH(req: NextRequest) {
  const session = await getSession();
  if (!session || (session.role !== "ADMIN" && session.role !== "STAFF")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();
  const { orderNumber, status } = body as {
    orderNumber?: string;
    status?: OrderStatus;
  };

  if (!orderNumber || !status) {
    return NextResponse.json({ error: "Missing orderNumber or status" }, { status: 400 });
  }

  const order = demoStore.orders.find((o) => o.orderNumber === orderNumber);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const previousStatus = order.status;
  order.status = status;

  demoStore.auditLogs.unshift({
    id: `AUD-${Date.now()}`,
    actorEmail: session.email,
    action: `ORDER_STATUS_CHANGE (${previousStatus} -> ${status})`,
    target: orderNumber,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ order, auditLogs: demoStore.auditLogs });
}
