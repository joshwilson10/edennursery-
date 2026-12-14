# Site map & interactions

Reference site analyzed: urbanecologycenter.org (Dec 2026). Our routes mirror its menu.
Everything marked ⚙️ is interactive.

## Global (every page)
- ⚙️ Announcement bar — dismiss (×)            → components/layout/AnnouncementBar.tsx
- Logo → `/`
- ⚙️ Main menu — 6 dropdowns (hover / click)    → components/layout/NavMenu.tsx
- ⚙️ Search icon → `/search` (live filter)       → app/search
- ⚙️ Sign in (Clerk modal) / avatar menu + "My account"
- Donate button → `/support/donate`
- ⚙️ Mobile menu (☰) with collapsible groups    → components/layout/MobileMenu.tsx
- Footer — logo, tagline, social links, 6 link columns, legal line

## Menu → routes
| Menu | Items | Route |
|---|---|---|
| About | About Us, Mission/Vision/Values, History, Staff, Board, Careers, Blog | `/about`, `/about/[slug]`, `/blog`, `/blog/[slug]` |
| Programs & Events | Calendar, Summer Camp, Early Learners, Adventure Days, Environmental Education, Group Nature Experiences | `/events`, `/events/[slug]`, `/programs`, `/programs/[slug]` |
| Branches | 3 branches | `/branches`, `/branches/[slug]` |
| Volunteer | Volunteer With Us | `/volunteer` |
| Rentals & Parties | Venue Rentals, Weddings, Birthday Parties | `/rentals`, `/rentals/[slug]` |
| Support | Donate Now, Become a Member, More Ways to Give | `/support`, `/support/donate`, `/support/membership` |

## Home page sections (in order)
1. Hero — headline, "Plan a Visit", side card "Give a gift of nature" → Donate
2. Programs and Events — 3 audience cards
3. Featured event
4. Our Branches — 3 cards, "Learn More" + "Rent this Venue"
5. Volunteer CTA — "Browse Now"
6. Rentals & Parties — cards
7. Support — ways-to-give grid
8. Photo strip — 5 images
9. Latest from our Blog — 4 posts, "Read More"
10. ⚙️ Newsletter — email → step 2 preferences (branches, interests) → "No thanks" / Save

## Page-level interactions
- `/events` ⚙️ branch filter tabs
- `/branches/[slug]` ⚙️ tabs: Visit / Events here / Trails & map; directions link
- `/volunteer` ⚙️ FAQ accordion
- `/support/donate` ⚙️ one-time/monthly toggle, preset amounts, custom amount → Stripe Checkout
- `/support/membership` ⚙️ 3 tiers → sign in (Clerk) → Stripe Checkout (yearly)
- `/support/thank-you` — reads Stripe session, shows amount
- `/account` (signed-in only) — membership status, ⚙️ "Manage billing" → Stripe portal

## Payments & accounts flow
Sign up (Clerk) → Clerk webhook creates Stripe customer → Checkout → Stripe webhook
→ membership saved on Clerk user → shown on `/account`.
