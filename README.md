# LISHARO — Precision Printing & Luxury Packaging

A full-stack Next.js App Router website, interactive 3D print showcase, historical storytelling experience, configurable e-commerce platform, and studio administration portal for **LISHARO** (Bengaluru, Karnataka, India).

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with centralized brand design tokens (`#F8F6F0` Warm Ivory, `#FFFEFB` Porcelain White, `#191919` Deep Charcoal, `#B89B68` Champagne Gold, `#A49A8B` Warm Taupe, `#692D36` Heritage Burgundy)
- **Typography:** Cormorant Garamond, Manrope, DM Sans, IBM Plex Mono (`next/font/google`)
- **3D & Motion:** Three.js, React Three Fiber, React Three Drei, GSAP + ScrollTrigger, Lenis
- **Forms, Validation & State:** React Hook Form, Zod, Zustand
- **Backend & Persistence:** PostgreSQL + Prisma ORM schema, JWT HTTP-only session auth (`jose`), Razorpay test-mode webhook/checkout boundary, S3-compatible private artwork quarantine boundary
- **Testing:** Vitest (unit tests) & Playwright (end-to-end tests)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and adjust values if connecting PostgreSQL, Razorpay test keys, or S3 storage.
   - Note: The site runs locally out of the box in **demo mode** without requiring external paid services.
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Database Setup (PostgreSQL + Prisma)

```bash
npx prisma generate
npx prisma migrate dev --name init
npx tsx prisma/seed.ts
```

## Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm start` — Run production server
- `npm run lint` — Run ESLint
- `npm test` — Run Vitest unit tests
- `npm run test:e2e` — Run Playwright end-to-end tests

## Centralized Configuration & Content

- `src/config/brand.ts` — Brand name, logo SVG path / wordmark, colour tokens, demo pricing flag
- `src/config/navigation.ts` — Header & footer navigation
- `src/config/business.ts` — Currency, GST rate, shipping thresholds, approved client logos
- `src/config/contact.ts` — Studio address, email, phone, WhatsApp, social links
- `src/content/*` — Sample products, services, portfolio, machinery, industries, insights, story, FAQ, testimonials
