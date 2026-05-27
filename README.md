# TemplateCraft

TemplateCraft is a marketplace MVP for buying and selling website templates. It includes the original static storefront plus a Node/SQLite backend for local full-stack testing.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Demo accounts

All seeded demo accounts use this local password:

```text
templatecraft123
```

- Seller: `seller@templatecraft.local`
- Admin: `admin@templatecraft.local`
- Buyer: `buyer@templatecraft.local`

Change `SEED_PASSWORD` in your environment before any real deployment.

## What works now

- API-backed template catalog and seller storefronts
- Buyer/seller/admin login sessions
- Seller dashboard backed by SQLite
- Seller template submissions with optional ZIP and preview image uploads
- Admin review queue with approve/reject actions
- Demo checkout orders
- Optional Stripe Checkout Session creation when `STRIPE_SECRET_KEY` is configured

## Environment

Copy `.env.example` into your host environment or set the variables directly:

```text
PORT=3000
APP_URL=http://localhost:3000
STRIPE_SECRET_KEY=
SEED_PASSWORD=templatecraft123
```

## Deployment note

GitHub Pages can only host the static pages. The backend needs a Node host such as Render, Railway, Fly.io, or a VPS. For production, replace the local SQLite database and uploaded files with managed storage, add Stripe webhooks, and set secure secrets.
