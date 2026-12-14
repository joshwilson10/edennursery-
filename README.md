# Eden Nursery website

Next.js 15 (App Router) + TypeScript + Tailwind, with **Clerk** for accounts and **Stripe** for donations and memberships.
Layout and navigation are modeled on a nature-center site (see `docs/`). All text is **sample content** — replace it.

## Where to edit things
| What | File |
|---|---|
| Site name, tagline, announcement, social links | `lib/site.ts` |
| Menus (header, mobile, footer) | `lib/navigation.ts` |
| Branches, programs, events, rentals, blog, about pages | `lib/content/*.ts` |
| Donation amounts, membership tiers & prices | `lib/content/support.ts` |
| Colors, fonts, spacing | `tailwind.config.ts`, `app/layout.tsx` |
| Home page section order | `app/page.tsx` |

## Run it locally
1. Install Node.js 20+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in your keys (below).
4. `npm run dev` → http://localhost:3000

## Set up Clerk (accounts)
1. Create an app at dashboard.clerk.com → copy the publishable and secret keys into the env vars.
2. Webhooks → Add endpoint `https://YOUR-SITE/api/webhooks/clerk`, event `user.created` → copy the signing secret to `CLERK_WEBHOOK_SIGNING_SECRET`.

## Set up Stripe (payments)
1. dashboard.stripe.com (test mode) → Developers → API keys → copy keys into the env vars.
2. Developers → Webhooks → Add endpoint `https://YOUR-SITE/api/webhooks/stripe` with events
   `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted` → copy the signing secret to `STRIPE_WEBHOOK_SECRET`.
3. Settings → Billing → Customer portal → turn it on (used by "Manage billing" on `/account`).
4. Local testing: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`. Test card `4242 4242 4242 4242`.

No Stripe products are needed: prices are created at checkout from `lib/content/support.ts`.

## Deploy (Vercel)
Import this repo at vercel.com/new, add every variable from `.env.example`, deploy, then point both webhooks at your live URL.

## How payments link to accounts
Sign up → Clerk webhook creates a Stripe customer (stored in the user's private metadata) →
checkout uses that customer → Stripe webhook saves membership `{ tier, status, renewsAt }`
to the user's public metadata → `/account` shows it.
