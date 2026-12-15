import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";

/**
 * BLOCK — reusable "text box + photo box" section.
 *
 * Sized for conversions (common landing-page practice):
 *  - Fits in one screen on a typical laptop (min 560px tall on desktop, ~1200px wide),
 *    so the visitor sees the message, the photo and the button without scrolling.
 *  - Text column capped at ~60 characters per line (max-w 34rem) for easy reading.
 *  - Photo is 4:5 portrait — the same shape as an Instagram post, fills the column well.
 *  - ONE clear call-to-action button.
 *  - On phones it stacks: text first, then photo.
 *
 * Usage:
 *   <Block eyebrow="About Us" title="Our Mission" image="/images/blocks/mission.jpg"
 *          cta={{ label: "Get a Quote", href: "/get-a-quote" }}>
 *     <p>Your text…</p>
 *   </Block>
 *
 * Options: imageSide="left" | "right" (default right), tone="white" | "sand" | "green".
 */
export type BlockProps = {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  image?: string; // leave empty for a placeholder box
  imageAlt?: string;
  imageSide?: "left" | "right";
  cta?: { label: string; href: string };
  tone?: "white" | "sand" | "green";
};

const tones = {
  white: { bg: "bg-white", title: "text-brand-900", text: "text-ink/80", eyebrow: "text-brand-500" },
  sand: { bg: "bg-earth-100", title: "text-brand-900", text: "text-ink/80", eyebrow: "text-brand-500" },
  green: { bg: "bg-brand-900", title: "text-white", text: "text-white/80", eyebrow: "text-brand-300" },
};

export function Block({
  title, eyebrow, children, image, imageAlt = "", imageSide = "right", cta, tone = "white",
}: BlockProps) {
  const t = tones[tone];
  return (
    <section className={t.bg}>
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 md:min-h-[560px] md:grid-cols-2 md:gap-16 md:py-20">
        <div className={imageSide === "left" ? "md:order-2" : ""}>
          {eyebrow && <p className={`text-sm font-semibold uppercase tracking-wider ${t.eyebrow}`}>{eyebrow}</p>}
          <h2 className={`mt-2 font-heading text-4xl leading-tight md:text-5xl ${t.title}`}>{title}</h2>
          <div className={`mt-5 max-w-[34rem] space-y-4 text-lg leading-relaxed ${t.text}`}>{children}</div>
          {cta && <ButtonLink href={cta.href} className="mt-8">{cta.label}</ButtonLink>}
        </div>
        <div className={`mx-auto w-full max-w-[480px] ${imageSide === "left" ? "md:order-1" : ""}`}>
          <div className="aspect-[4/5] overflow-hidden rounded-card shadow-lg ring-1 ring-black/5">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt={imageAlt} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-100 to-earth-300 text-brand-700/60">
                <span className="text-4xl">🖼</span>
                <span className="text-sm font-semibold">Photo · 4:5</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
