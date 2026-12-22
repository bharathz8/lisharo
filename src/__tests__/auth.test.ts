import { describe, it, expect } from "vitest";
import { createSessionToken, verifySessionToken } from "@/lib/auth";

describe("LISHARO Session Auth", () => {
  it("signs and verifies a JWT session payload", async () => {
    const token = await createSessionToken({
      userId: "user-123",
      email: "client@lisharo.example",
      name: "Test Client",
      role: "CUSTOMER",
    });

    const verified = await verifySessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.email).toBe("client@lisharo.example");
    expect(verified?.role).toBe("CUSTOMER");
  });

  it("rejects tampered tokens", async () => {
    const verified = await verifySessionToken("invalid.token.value");
    expect(verified).toBeNull();
  });
});
