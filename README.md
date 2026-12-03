# Threadline

Nigeria-first apparel storefront that dropships made-to-order clothing from Alibaba manufacturers.
Built with Next.js 16 (App Router) and React 19 in plain JavaScript and JSX — no TypeScript.

## What is here

| Area | Route | Notes |
| --- | --- | --- |
| Home | `/` | Hero, best sellers, how it works, new in |
| Shop | `/shop` | Category chips, size filter, price cap, search, sort |
| Product | `/product/[slug]` | Statically generated, size/colour picker, Product JSON-LD |
| Cart | `/cart` | Client cart persisted to `localStorage`, re-priced on the server |
| Checkout | `/checkout` | Server action, validation, bank-transfer instructions |
| Order | `/order/[number]` | Confirmation, transfer amount, receipt, status pill |
| Track | `/track` | Look up an order by `THR-…` reference |
| Admin | `/admin` | Orders table, revenue/margin stats, status updates |
| Policies | `/shipping`, `/returns`, `/privacy`, `/terms`, `/about`, `/contact` | Shared `.prose` styles |
| SEO | `/sitemap.xml`, `/robots.txt` | Generated from the catalogue |

## Getting started

```sh
npm install
cp .env.example .env.local   # fill in your real values
npm run dev                  # http://localhost:3000
```

Checks:

```sh
npm test        # node --test tests/*.test.js
npm run build   # next build
```

## Environment

All values are optional for local development; the defaults in `lib/site.js` and `lib/pricing.js`
are placeholders you must replace before taking real money.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used in metadata, sitemap and robots. **Read at build time** — set it before `next build` in production. |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Displayed support email |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, e.g. `2348012345678` |
| `NEXT_PUBLIC_BANK_NAME` / `_ACCOUNT_NAME` / `_ACCOUNT_NUMBER` | Bank-transfer instructions shown at checkout |
| `FX_NGN_PER_USD` | Naira per USD used for landed-cost maths |
| `ADMIN_TOKEN` | 12+ character secret that signs the admin session cookie |
| `DATA_DIR` | Directory for `orders.json`. Mount a persistent volume here in production. |

## Money and pricing

Every amount is an **integer number of naira**; nothing is stored as a float.

```
landed cost = supplier USD cost × FX × 1.32 import buffer + ₦1,800 last mile
suggested retail = 2.6 × landed cost, rounded to the nearest ₦500
```

`lib/pricing.js` owns those constants and the helpers (`landedUnitCostNgn`, `suggestedRetailNgn`,
`productEconomics`, `basketTotals`, `sourcingEconomics`). `npm test` asserts that every catalogue
product still clears a 25% margin at the default FX rate.

Shipping: free at or above a ₦75,000 subtotal, otherwise ₦3,500; studio pickup in Lekki is free.

## Orders

`lib/orders.js` validates the customer, the delivery details and every cart line, then snapshots unit
prices, totals and estimated sourcing cost into the order. Prices are always re-derived from the
catalogue on the server — a client-supplied price is ignored.

Orders are written to `$DATA_DIR/orders.json` through a serialised write queue with an atomic
temp-file rename. That is deliberate for a one-operator store; the read/write functions at the bottom
of `lib/orders.js` are the only thing to replace when moving to Postgres.

Statuses: `pending_payment → paid → sourcing → shipped → delivered`, plus `cancelled`.

## Admin

Set `ADMIN_TOKEN` to a long random string, then sign in at `/admin/login` with that token. The token
is never stored in the browser: the server sets an httpOnly `threadline_admin` cookie containing an
HMAC of the token, and every admin server action re-verifies it.

## Before taking real money

1. Replace every catalogue product's supplier block — `verified` is `false` and the Alibaba costs are
   samples. Confirm MOQ, unit price, shipping weight and lead time with each supplier.
2. Replace the bank details, WhatsApp number, email and site URL.
3. Swap the generated SVG silhouettes in `components/ProductArt.jsx` for real product photography
   (`product.image`, then add the host to `images.remotePatterns` in `next.config.mjs`).
4. Mount a persistent volume for `DATA_DIR`; without it orders vanish on redeploy.
5. Payment is manual bank transfer plus a WhatsApp receipt. There is no gateway and no automatic
   reconciliation.
