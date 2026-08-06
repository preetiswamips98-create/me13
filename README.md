# Me13 — Your Caring Pads

A premium, production-ready D2C landing website for Me13, a feminine hygiene brand, built with Next.js 15, TypeScript, Tailwind CSS and Framer Motion.

## Tech Stack

- **Next.js 15** (App Router, Server Components)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** for animation
- **Lucide React** for icons
- **React Hook Form + Zod** for form validation
- **next/image**, **next/font** for performance

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configure WhatsApp Ordering

Every "Buy Now" button opens a pre-filled WhatsApp order message. Update the number in:

```
constants/site.ts → whatsappNumber: "91XXXXXXXXXX"
```

Replace `91XXXXXXXXXX` with your real WhatsApp Business number (country code + number, no `+` or spaces).

## Project Structure

```
app/                  Routes, layouts, metadata, SEO files
components/
  ui/                 Reusable primitives (Button, Badge, SectionHeading, Reveal)
  layout/             Navbar, Footer, ScrollProgress, FloatingWhatsApp, StickyBuyBar
  products/           ProductCard, QuantitySelector
  sections/           Hero, About, Products, Benefits, Comparison, Reviews, Faq, FinalCta, Newsletter
constants/            Site config, product catalog, reviews, FAQs
lib/                  WhatsApp helper, utility functions
types/                Shared TypeScript types
public/               Static assets (icons, images)
```

## Editing Content

- **Products** — edit `constants/products.ts`
- **Reviews / FAQ / Comparison / Benefits** — edit `constants/content.ts`
- **Brand info, nav links, social links** — edit `constants/site.ts`
- **Colors** — edit `tailwind.config.ts` (`primary`, `secondary`, `accent`, `ink`)

## Before Deploying

1. Replace the WhatsApp number in `constants/site.ts`.
2. Add real product photography to `public/images/` and update `image` fields in `constants/products.ts`.
3. Add `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` and `og-image.jpg` to `public/`.
4. Update `SITE.url` in `constants/site.ts` to your production domain.
5. Run `npm run build` to verify a clean production build.

## Scripts

| Command         | Description              |
| ---------------- | ------------------------ |
| `npm run dev`    | Start the dev server     |
| `npm run build`  | Production build          |
| `npm run start`  | Start production server  |
| `npm run lint`   | Run ESLint                |
