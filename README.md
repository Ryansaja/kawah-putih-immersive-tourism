# Kawah Putih Immersive Tourism Landing Page

World-class immersive tourist destination landing page for Kawah Putih, Ciwidey, Bandung Regency, West Java, Indonesia.

## Ringkasan ID

Project ini membangun landing page sinematik untuk Kawah Putih dengan storytelling kabut, danau belerang turkuois, panduan tiket, rute, paket wisata, ulasan, blog, PWA, SEO, dan integrasi booking WhatsApp.

## EN Summary

This project delivers a cinematic tourism landing page for Kawah Putih with mist storytelling, turquoise sulfuric lake visuals, ticket guide, route planning, travel packages, reviews, blog, PWA, SEO, and WhatsApp booking integration.

## Stack

- Next.js 14 App Router + TypeScript
- Tailwind CSS + Framer Motion + GSAP dependency
- Three.js dependency for advanced future fog layer
- shadcn/ui-style primitives + Radix Dialog/Tabs
- Sanity CMS schemas
- Supabase SQL schema
- OpenWeather API route
- Google Maps embed + style JSON
- yet-another-react-lightbox gallery
- i18n: ID, EN, ZH, JA
- Schema.org TouristAttraction + FAQPage
- PWA manifest + service worker

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/id`.

## Verify

```bash
npm run lint
npm run typecheck
npm run build
```

## Important environment variables

See `.env.example` for OpenWeather, Google Maps, Supabase, Sanity, GA4, Meta Pixel, and WhatsApp settings.
