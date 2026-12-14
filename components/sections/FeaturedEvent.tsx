import { ButtonLink } from "@/components/ui/Button";
import { events } from "@/lib/content/events";
import { getBranch } from "@/lib/content/branches";

export function FeaturedEvent() {
  const e = events[0];
  if (!e) return null;
  return (
    <section className="bg-earth-100">
      <div className="container grid items-center gap-8 py-14 md:grid-cols-2">
        <div className="aspect-video rounded-card bg-gradient-to-br from-earth-300 to-brand-300" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-500">Featured event</p>
          <h2 className="mt-2 font-heading text-3xl text-brand-900">{e.title}</h2>
          <p className="mt-2 text-sm text-ink/70">
            {new Date(e.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} · {e.time} · {getBranch(e.branch)?.name}
          </p>
          <p className="mt-4 text-ink/80">{e.summary}</p>
          <ButtonLink href={`/events/${e.slug}`} className="mt-6">Learn more</ButtonLink>
        </div>
      </div>
    </section>
  );
}
