# Flicking — Wear Your Vibe

A Next.js + TypeScript e-commerce starter featuring a neon 3D landing hero, Supabase backend, Stripe Checkout, Cloudinary media, Tailwind UI, and Zustand cart.

## Features
- 3D landing hero using react-three-fiber/drei with bloom and postprocessing
- Product grid with Cloudinary images, hover tilt, quick add
- Product page with carousel, sizes, colors, embedded 3D viewer (GLB/DRACO)
- Client cart using Zustand (persisted to localStorage)
- Stripe Checkout session via `/api/checkout`, webhook at `/api/webhooks/stripe`
- Supabase schema for products/orders, RLS-ready, optional admin table
- Admin panel `/admin` with basic product CRUD and orders list
- Search & filters
- Tailwind neon theme + Framer Motion microinteractions

## Tech
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Stripe (Checkout + Webhooks)
- Supabase (Database + Auth)
- Cloudinary (Images)
- react-three-fiber + @react-three/drei
- Zustand (cart store)

## Getting Started

1) Clone and install

```bash
pnpm i # or npm i / yarn
```

2) Env vars

Copy `.env.local.example` to `.env.local` and fill values:
- NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET
- NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
- ADMIN_USER_IDS or ADMIN_EMAILS (comma-separated)

3) Supabase
- Create a new Supabase project
- Run SQL in `supabase/migration.sql`
- (Optional) Apply example policies in `supabase/policies.sql`
- Get project URL + keys from Settings → API

4) Seed data

```bash
npm run seed
```

This inserts 6 sample products with Cloudinary images and placeholder GLB URLs.

5) Stripe
- Create account at `https://dashboard.stripe.com`
- Get Secret key and Publishable key
- In Developers → Webhooks: add endpoint to your deployment URL + `/api/webhooks/stripe`
- Copy the webhook signing secret to `.env.local` as `STRIPE_WEBHOOK_SECRET`

6) Cloudinary
- Create account at `https://cloudinary.com`
- Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- (Optional) Create unsigned upload preset for admin upload; store API keys for signed uploads

7) Run

```bash
npm run dev
```

8) Build

```bash
npm run build && npm start
```

## RLS and Admin
- By default, product writes must be done using the service role key server-side
- Lock down `products` with RLS enabling read for all, write for admins
- Optionally create an `admins` table mapping `auth.users.id` and use it in policies

See `supabase/policies.sql` for examples. Never expose `SUPABASE_SERVICE_ROLE_KEY` to the client.

## Stripe Security
- `/api/webhooks/stripe` verifies the signature with `STRIPE_WEBHOOK_SECRET`
- `/api/checkout` runs server-side and stores an order draft row, linking `stripe_session_id`

## Image/3D Performance
- Use Cloudinary transformations for responsive images
- Use compressed GLB/DRACO models
- The 3D viewer is lazy-loaded with React Suspense; on mobile we dial down effects and frame-loop

## Deploy (Vercel)
- Push to GitHub and import on Vercel
- Set all env vars in Vercel Project Settings → Environment Variables
- Add Stripe webhook endpoint (Production URL + `/api/webhooks/stripe`)

## Scripts
- `npm run check`: sanity-checks Stripe and Supabase keys
- `npm run seed`: seeds sample products

## License
MIT 
