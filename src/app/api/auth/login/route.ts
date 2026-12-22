import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { setSessionCookie } from "@/lib/auth";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
  mode: z.enum(["customer", "admin"]).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid credentials format" }, { status: 400 });
    }

    const { email, password, mode } = parsed.data;

    if (mode === "admin") {
      // Never expose or hardcode default production admin passwords
      const envAdminEmail = process.env.DEV_ADMIN_EMAIL;
      const envAdminPass = process.env.DEV_ADMIN_PASSWORD;

      if (
        process.env.NODE_ENV === "production" ||
        !envAdminEmail ||
        !envAdminPass
      ) {
        return NextResponse.json(
          {
            error:
              "Admin authentication requires configured identity provider or DEV_ADMIN_EMAIL / DEV_ADMIN_PASSWORD in local development.",
          },
          { status: 401 }
        );
      }

      if (email !== envAdminEmail || password !== envAdminPass) {
        return NextResponse.json({ error: "Invalid admin credentials" }, { status: 401 });
      }

      const session = {
        userId: "admin-dev",
        email,
        name: "LISHARO Studio Admin",
        role: "ADMIN" as const,
      };
      await setSessionCookie(session);
      return NextResponse.json({ user: session });
    }

    // Customer login (Development demo session when DB not connected)
    if (process.env.NODE_ENV === "production" && !process.env.DATABASE_URL) {
      return NextResponse.json(
        { error: "Customer database not configured" },
        { status: 503 }
      );
    }

    const session = {
      userId: `cust-${Buffer.from(email).toString("hex").slice(0, 8)}`,
      email,
      name: email.split("@")[0],
      role: "CUSTOMER" as const,
    };
    await setSessionCookie(session);
    return NextResponse.json({ user: session });
  } catch {
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
  }
}
