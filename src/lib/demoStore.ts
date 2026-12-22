/**
 * LISHARO Server-Side Development Store
 * Used ONLY when DATABASE_URL is not configured in local development so the
 * full e-commerce, quotation, artwork, and admin flows run without external services.
 * In production, configure PostgreSQL + Prisma ORM.
 */

export type OrderStatus =
  | "Pending"
  | "Payment Confirmed"
  | "Artwork Review"
  | "Awaiting Customer Approval"
  | "Approved"
  | "In Production"
  | "Quality Check"
  | "Dispatched"
  | "Delivered"
  | "Cancelled"
  | "Refunded";

export interface StoredOrder {
  orderNumber: string;
  idempotencyKey: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    addressLine1: string;
    city: string;
    state: string;
    postalCode: string;
  };
  shippingMethod: "standard" | "express";
  status: OrderStatus;
  subtotalPaise: number;
  taxPaise: number;
  shippingPaise: number;
  totalPaise: number;
  items: Array<{
    productSlug: string;
    productName: string;
    quantity: number;
    totalPricePaise: number;
  }>;
  createdAt: string;
}

export interface StoredQuote {
  quoteNumber: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  productType: string;
  quantity: number;
  dimensions?: string;
  finishes?: string;
  notes?: string;
  status: "New" | "Reviewing" | "Quoted";
  createdAt: string;
}

export interface StoredEnquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface StoredArtwork {
  fileKey: string;
  fileName: string;
  sizeBytes: number;
  contentType: string;
  orderRef?: string;
  notes?: string;
  scanStatus: "Quarantined (Pending Scan)" | "Clean";
  createdAt: string;
}

export interface StoredAuditLog {
  id: string;
  actorEmail: string;
  action: string;
  target: string;
  createdAt: string;
}

const globalForDemo = globalThis as unknown as {
  __lisharoDemoStore?: {
    orders: StoredOrder[];
    quotes: StoredQuote[];
    enquiries: StoredEnquiry[];
    artworks: StoredArtwork[];
    auditLogs: StoredAuditLog[];
  };
};

if (!globalForDemo.__lisharoDemoStore) {
  globalForDemo.__lisharoDemoStore = {
    orders: [
      {
        orderNumber: "LSH-DEMO-1001",
        idempotencyKey: "seed-demo-1001",
        customerName: "Sample Studio Client",
        customerEmail: "client@example.com",
        customerPhone: "+91 90000 00000",
        shippingAddress: {
          addressLine1: "Indiranagar",
          city: "Bengaluru",
          state: "Karnataka",
          postalCode: "560038",
        },
        shippingMethod: "standard",
        status: "In Production",
        subtotalPaise: 325000,
        taxPaise: 58500,
        shippingPaise: 25000,
        totalPaise: 408500,
        items: [
          {
            productSlug: "signature-foil-business-cards",
            productName: "Signature Foil Business Cards",
            quantity: 250,
            totalPricePaise: 325000,
          },
        ],
        createdAt: new Date().toISOString(),
      },
    ],
    quotes: [],
    enquiries: [],
    artworks: [],
    auditLogs: [],
  };
}

export const demoStore = globalForDemo.__lisharoDemoStore;
