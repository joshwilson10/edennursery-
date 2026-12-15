# Project handoff: Eden Nursery website

Paste this file (or attach it) at the start of a new AI chat to continue the project.
It sums up everything decided and built so far. It is not a word-for-word chat log.
Last updated: Update #3 (Dec 14, 2026, 8:12 pm ET).

> **Rules for the AI:**
> - Keep this file current. Update it (and the changelog at the bottom) in the same commit as every change.
> - Number every update: **Update #1, #2, #3…** Use the number in the changelog, in the commit message (`Update #N: …`) and when telling the owner what changed. The next number is one higher than the newest entry below.

## ⚠️ START HERE: remind the owner at the start of the next session
The owner asked to be reminded of this the next time we work on the project:
1. **Set up Stripe payments**: Stripe keys + webhook in Vercel (see README → "Set up Stripe").
2. **Set up Clerk login**: Clerk keys + webhook in Vercel (see README → "Set up Clerk").
3. **Then work on the looks**: real logo, colors, fonts, photos and text, replacing the wireframe placeholders.

---

## 1. What this is
- A website for **Eden Nursery**. The final business content is still TBD.
- **Design reference:** urbanecologycenter.org (a Milwaukee nature-center nonprofit). Its layout and menu were studied; our own content goes in.
- **Current stage: wireframe.** Every page has a slide with the page name at the top, then numbered "Category 1, 2, 3…" sections filled with repeated "Example text". The header and footer use example text too, and the logo reads "Logo".
- **Owner's priority:** get the whole site's structure and content down first. **Stripe (payments) and Clerk (accounts) come LAST.**

## 2. Accounts and where things live
| Thing | Where |
|---|---|
| Code (source of truth) | GitHub **joshwilson10/edennursery-** (branch `main`) |
| Hosting | Vercel team **Market Hackers**, project **edennursery** |
| Live URL | https://edennursery.vercel.app |
| Auto-deploy | Yes. Every push to `main` on joshwilson10/edennursery- goes live in about 1 minute |
| Vercel login | email/Google: jotrader0024@gmail.com. Vercel's GitHub login is now **joshwilson10** (switched from jotrader0024-tech) |
| Old site | Vercel project **market-hackers** (repo jotrader0024-tech/market-hackers) still serves **markethackers.net** and **www.markethackers.net** |
| Unused | GitHub repo **jotrader0024-tech/edennursery**: a one-time copy Vercel made. Safe to delete |

**Pending decision:** move markethackers.net to the edennursery project, then permanently delete the market-hackers project. The owner wanted this. Confirm with them right before deleting.

## 3. Tech stack
- Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3
- Clerk (`@clerk/nextjs` v6) for accounts. Stripe (`stripe` v18) for donations and memberships.
- **Preview mode:** without env keys, accounts and payments switch off automatically (`lib/auth-enabled.ts`). Sign-in is hidden and pay buttons say "Coming soon". The site builds and runs fine this way. To switch them on, add the keys in Vercel, listed in `.env.example`.
- Fonts: Fraunces (headings) and Inter (body), set in `app/layout.tsx`. Colors are in `tailwind.config.ts` (brand greens and earth/sand tones).

## 4. Site structure right now
**Top menu** (`lib/navigation.ts`): Home · About Us · Past Projects · Get a Quote · Donate. Search icon on the right. No separate Donate button.

| Page | Route | What's there |
|---|---|---|
| Home | `/` | Split hero: text and buttons on the left, a **9:16 reel video/photo** slot on the right (set in `lib/content/home.ts`, files go in `public/media/`). Then Categories 1–10 |
| About Us | `/about` | One **Block**: "Our Mission" text box + 4:5 photo (orange dahlias, `public/images/blocks/mission.jpg`) + Get a Quote button |
| Past Projects | `/past-projects` | Slide, then Category 1 = **scrollable gallery, 20 slots**, ‹ › arrows, click to enlarge (lightbox). Photos: `public/images/projects/` + `lib/content/projects.ts` |
| Get a Quote | `/get-a-quote` | Slide, then Category 1 = quote form (name, email, phone, project type, details). **Not wired to send yet**: it only shows a thank-you |
| Donate | `/support/donate` | Slide + donate form (one-time/monthly, presets/custom). Stripe Checkout once keys are added |
| Also built, not in the menu | `/programs`, `/events`, `/branches`, `/volunteer`, `/rentals`, `/blog`, `/support`, `/support/membership`, `/account`, `/search`, sign-in/up | Wireframe pages from the original nature-center layout. Keep, repurpose or delete |

## 5. Reusable pieces (how to build more pages)
- `components/wireframe/WireframePage.tsx`: slide + N numbered categories. Props: `title`, `count`, `content={{1: <X/>}}`, `boxes={{1: 4}}`, `hero={<X/>}`.
- `components/blocks/Block.tsx`: **the "Block" page style** (text box + photo box, sized for conversions). Details in `docs/BLOCKS.md`.
- `components/sections/ProjectGallery.tsx`: scroll gallery + lightbox.
- `components/sections/HomeHero.tsx`: text + reel hero.
- `lib/placeholder.ts`: the repeated "Example text" (`ex(n)`).
- Payment pieces: `components/payments/*`, `app/api/checkout`, `app/api/portal`, `app/api/webhooks/{stripe,clerk}`, `lib/customer.ts`.

## 6. How payments and accounts will work (when switched on)
Sign up (Clerk) → Clerk webhook creates a Stripe customer (stored in the Clerk user's privateMetadata) → Stripe Checkout (prices created on the fly from `lib/content/support.ts`) → Stripe webhook writes membership `{tier, status, renewsAt}` to the Clerk user's publicMetadata → `/account` shows it, and "Manage billing" opens the Stripe portal. Setup steps are in `README.md`.

## 7. History (short)
1. Analyzed urbanecologycenter.org (menu, home sections, components). Wrote `docs/site-map.md` and `docs/design-prompt/00–08` (master prompt for AI site builders).
2. Planned the folder tree. Dragging folders into vscode.dev flattened them, so we linked Claude to GitHub and pushed directly instead.
3. Built the full Next.js site: content-driven pages, dropdown nav, Clerk + Stripe.
4. Owner asked for a **wireframe**: page-name slide + numbered categories + "Example text" everywhere.
5. Added preview mode (no keys needed) and deployed on Vercel. The first deploy was a one-time copy to jotrader0024-tech/edennursery, so later pushes didn't show. **Fixed** by switching Vercel's GitHub login to joshwilson10 and connecting the project to joshwilson10/edennursery-.
6. New menu (Home, About Us, Past Projects, Get a Quote, Donate), Past Projects gallery, Get a Quote form, reel hero on Home.
7. About Us became a single **Block** (Our Mission). Block saved as a reusable style.

## 8. Owner's preferences
- Wants to see changes live and quickly. Keep explanations short and plain (not a developer).
- Build structure first with placeholders. Real text, photos and video come later.
- Don't change things that weren't asked for. Confirm before anything destructive (deleting projects, moving domains).
- Stripe and Clerk last.

## 9. Possible next steps
- Fill in real content (text, logo, photos, reel video).
- Wire Get a Quote to email (for example Resend), or a form service.
- Move markethackers.net → edennursery, then delete the market-hackers project (confirm first).
- Decide what to do with the unused nature-center pages.
- Finally: Clerk and Stripe keys in Vercel, plus webhooks (see README).

## 10. Changelog (newest first)
- **Update #3** (Dec 14, 8:12 pm): Saved progress. Added the START HERE reminder for next session (Stripe → Clerk → looks).
- **Update #2** (Dec 14, 8:10 pm): Announcement bar changed from gold (`earth-500`) to green (`brand-700`, #2f5a24) to match the site.
- **Update #1** (Dec 14, 8:09 pm): Started numbering updates. Every change from now on is Update #N.

**Before numbering:**
- **Dec 14, 8:07 pm**: Added owner's dahlia photo to the Our Mission Block. HANDOFF.md is now updated with every change.
- **Dec 14, 8:05 pm**: About Us became a single Block (Our Mission). Created the reusable Block component (`docs/BLOCKS.md`). Created HANDOFF.md.
- **Dec 14, 7:58 pm**: Vercel connected to joshwilson10/edennursery-. Auto-deploy works.
- **Dec 14, 7:50 pm**: Home reel hero. New 5-item menu. Past Projects gallery. Get a Quote form.
- **Dec 14, 5:50 pm**: First Vercel deploy (preview mode, no keys).
- **Dec 14, earlier**: Full Next.js site, then wireframe mode.
