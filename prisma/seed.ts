/**
 * LISHARO Development Seed Script
 * Populates PostgreSQL with sample categories and products from src/content/products.ts.
 * Run: npx tsx prisma/seed.ts (after configuring DATABASE_URL)
 */

import { PrismaClient } from "@prisma/client";
import { PRODUCT_CATEGORIES, PRODUCTS } from "../src/content/products";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding LISHARO categories...");
  for (let i = 0; i < PRODUCT_CATEGORIES.length; i++) {
    const cat = PRODUCT_CATEGORIES[i];
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, sortOrder: i },
      create: {
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
        sortOrder: i,
      },
    });
  }

  console.log("Seeding LISHARO sample products...");
  for (const prod of PRODUCTS) {
    const category = await prisma.category.findUnique({
      where: { slug: prod.categorySlug },
    });
    if (!category) continue;

    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {
        name: prod.name,
        shortDescription: prod.shortDescription,
        description: prod.description,
        basePricePaise: prod.basePricePaise,
        hasApprovedPricing: prod.hasApprovedPricing,
        leadTimeDays: prod.leadTimeDays,
        specsJson: prod.specs as object,
      },
      create: {
        slug: prod.slug,
        name: prod.name,
        categoryId: category.id,
        shortDescription: prod.shortDescription,
        description: prod.description,
        basePricePaise: prod.basePricePaise,
        hasApprovedPricing: prod.hasApprovedPricing,
        leadTimeDays: prod.leadTimeDays,
        specsJson: prod.specs as object,
      },
    });
  }

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
