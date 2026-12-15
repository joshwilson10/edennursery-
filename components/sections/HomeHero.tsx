import { ButtonLink } from "@/components/ui/Button";
import { homeHero } from "@/lib/content/home";
import { ex } from "@/lib/placeholder";

// Home page top: text on the left, reel-sized (9:16) video or photo on the right.
export function HomeHero() {
  const { video, image, poster } = homeHero;
  return (
    <section className="bg-brand-900 text-white">
      <div className="container grid items-center gap-10 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Home</p>
          <h1 className="mt-3 font-heading text-5xl leading-tight md:text-6xl">{ex(3)}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">{ex(14)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/get-a-quote">Get a Quote</ButtonLink>
            <ButtonLink href="/past-projects" variant="secondary">Past Projects</ButtonLink>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px]">
          <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-black/30 shadow-2xl ring-1 ring-white/15">
            {video ? (
              <video src={video} poster={poster || undefined} autoPlay muted loop playsInline
                className="h-full w-full object-cover" />
            ) : image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-brand-700 to-ink text-white/70">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-2xl">▶</span>
                <p className="text-sm font-semibold">Reel video / photo</p>
                <p className="text-xs text-white/50">9:16 · add in lib/content/home.ts</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
