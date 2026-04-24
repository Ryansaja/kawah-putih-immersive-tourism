# Architecture

Kawah Putih Immersive Tourism is a production-style monorepo:

- `apps/web`: Next.js 14 App Router frontend, multilingual immersive landing page.
- `packages/cms`: Sanity schemas for blog posts, packages, and reviews.
- `packages/database`: Supabase SQL schema for bookings and newsletter subscribers.
- `packages/config`: shared maps and WhatsApp configuration.
- `infra/vercel`: deployment config.

External integrations are isolated behind environment variables: OpenWeather, Google Maps, Supabase, Sanity, GA4, Meta Pixel, and WhatsApp.
