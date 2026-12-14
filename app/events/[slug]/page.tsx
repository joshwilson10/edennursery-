import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { events, getEvent } from "@/lib/content/events";
import { getBranch } from "@/lib/content/branches";

export const generateStaticParams = () => events.map((e) => ({ slug: e.slug }));

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const event = getEvent((await params).slug);
  if (!event) notFound();
  const branch = getBranch(event.branch);
  const date = new Date(event.date + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
  return (
    <>
      <PageHeader eyebrow="Event" title={event.title} intro={event.summary} />
      <div className="container grid gap-10 py-14 md:grid-cols-[2fr_1fr]">
        <div className="prose-body max-w-prose">
          <p>Add the full event description here.</p>
        </div>
        <aside className="space-y-3 rounded-card bg-brand-50 p-6">
          <p><strong>When:</strong> {date}, {event.time}</p>
          <p><strong>Where:</strong> {branch?.name}<br /><span className="text-sm">{branch?.address}</span></p>
          <div className="flex gap-2"><Badge>{event.audience}</Badge><Badge>{event.price}</Badge></div>
          {/* Point this at your registration system when ready */}
          <ButtonLink href="#" className="w-full">Register</ButtonLink>
        </aside>
      </div>
    </>
  );
}
