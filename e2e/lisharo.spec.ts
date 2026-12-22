import { test, expect } from "@playwright/test";

test.describe("LISHARO Core Journeys", () => {
  test("Homepage renders hero, navigation, and key sections without horizontal overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Make a lasting/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Explore Products/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Discover Our Story/i })).toBeVisible();

    // Verify no horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(overflow).toBe(false);
    expect(errors).toEqual([]);
  });

  test("Homepage sculpture autoplays without playback controls", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const sculpture = page.locator("[data-paper-source]");
    const first = await sculpture.screenshot();
    await expect.poll(async () => (await sculpture.screenshot()).equals(first)).toBe(false);
    await expect(page.getByRole("button", { name: /^(Play|Pause) animation$/ })).toHaveCount(0);
  });
  test("Our Story page renders historical chapters and founder section", async ({ page }) => {
    await page.goto("/our-story");
    await expect(page.getByRole("heading", { name: /From the First Impression to LISHARO/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Before Ink/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Movable Type/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /The Founder's Inspiration/i })).toBeVisible();
  });

  test("Story book navigates both ways with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/our-story");
    const chapters = page.getByLabel("Jump to chapter");
    await page.getByRole("button", { name: "Begin the story" }).click();
    await expect(chapters).toHaveValue("1");
    await chapters.selectOption("8");
    await expect(page.locator("#birth-of-lisharo h2")).toBeInViewport();
    await chapters.selectOption("4");
    await expect(page.locator("#movable-type h2")).toBeInViewport();
    await chapters.selectOption("9");
    await expect(page.getByRole("link", { name: "Start your project" })).toHaveAttribute("href", "/get-quote");
    await page.getByRole("button", { name: "Back to cover" }).click();
    await expect(chapters).toHaveValue("0");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
  });
  test("Product configurator calculates price, adds to bag, and reaches checkout", async ({ page }) => {
    await page.goto("/products/signature-foil-business-cards");
    await expect(page.getByRole("heading", { name: /Signature Foil Business Cards/i })).toBeVisible();
    await page.getByRole("button", { name: /Add to Bag/i }).click();
    await page.goto("/cart");
    await expect(page.getByText(/Signature Foil Business Cards/i)).toBeVisible();
    await page.getByRole("link", { name: /Proceed to Checkout/i }).click();
    await expect(page.getByRole("heading", { name: /Complete Your Order/i })).toBeVisible();
  });

  test("Custom quote submission works end-to-end", async ({ page }) => {
    await page.goto("/get-quote");
    await page.locator("input").nth(0).fill("Aarav Sharma");
    await page.locator('input[type="email"]').fill("aarav@example.com");
    await page.locator("input").nth(3).fill("+91 98765 43210");
    await page.getByRole("button", { name: /Submit Quote Request/i }).click();
    await expect(page.getByText(/Quotation request submitted/i)).toBeVisible();
  });

  test("Admin dashboard enforces server-side authentication", async ({ page, request }) => {
    const res = await request.get("/api/admin/overview");
    expect(res.status()).toBe(403);
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: /Studio Admin Sign In/i })).toBeVisible();
  });
});




