# Blocks (saved page styles)

## Block — text box + photo box
File: `components/blocks/Block.tsx` · First used on: About Us (`app/about/page.tsx`)

Layout: text (eyebrow, big title, 1–3 short paragraphs, one button) beside a 4:5 photo.

Why this size (common conversion practice):
- Fits in one laptop screen (≥560px tall, 1200px wide max) — message, photo and button visible without scrolling.
- ~60 characters per line — easiest to read.
- 4:5 portrait photo — same as an Instagram post; easy to shoot on a phone.
- One button only — one clear next step.
- Phones: text first, photo below.

Use it anywhere:
```tsx
import { Block } from "@/components/blocks/Block";

<Block eyebrow="Services" title="Garden Design" image="/images/blocks/design.jpg"
       imageSide="left" tone="sand" cta={{ label: "Get a Quote", href: "/get-a-quote" }}>
  <p>Text here.</p>
</Block>
```
Stack several Blocks on a page and alternate `imageSide` and `tone` for rhythm.
