import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      {/* Replace this gradient with a full-bleed photo (next/image, fill, object-cover) */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-900 to-ink opacity-90" />
      <div className="container relative grid gap-10 py-24 md:grid-cols-[2fr_1fr] md:py-32">
        <div>
          <h1 className="font-heading text-5xl leading-tight md:text-7xl">{site.heroHeading}</h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/branches">Plan a Visit</ButtonLink>
            <ButtonLink href="/events" variant="secondary">See Events</ButtonLink>
          </div>
        </div>
        <div className="self-end rounded-card bg-white p-6 text-ink shadow-lg">
          <p className="font-heading text-2xl text-brand-900">Give a gift of nature</p>
          <p className="mt-2 text-sm text-ink/80">Your gift keeps trails, parks and programs open to everyone.</p>
          <ButtonLink href="/support/donate" className="mt-4 w-full">Donate Now</ButtonLink>
        </div>
      </div>
    </section>
  );
}
