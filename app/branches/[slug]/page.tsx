import { notFound } from "next/navigation";
import { PageHeader, Section } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";
import { EventList } from "@/components/sections/EventList";
import { branches, getBranch } from "@/lib/content/branches";
import { events } from "@/lib/content/events";

export const generateStaticParams = () => branches.map((b) => ({ slug: b.slug }));

export default async function BranchPage({ params }: { params: Promise<{ slug: string }> }) {
  const branch = getBranch((await params).slug);
  if (!branch) notFound();
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`;
  return (
    <>
      <PageHeader eyebrow="Branch" title={branch.name} intro={branch.summary}>
        <ButtonLink href={mapUrl}>Get directions</ButtonLink>
        <ButtonLink href="/rentals/venue-rentals" variant="secondary">Rent this venue</ButtonLink>
      </PageHeader>
      <Section>
        <Tabs tabs={[
          { label: "Visit", content: (
            <div className="space-y-3">
              <p><strong>Address:</strong> {branch.address}</p>
              <p><strong>Hours:</strong> {branch.hours}</p>
              <div className="flex flex-wrap gap-2">{branch.features.map((f) => <Badge key={f}>{f}</Badge>)}</div>
            </div>
          ) },
          { label: "Events here", content: (
            <EventList events={events.filter((e) => e.branch === branch.slug)} branches={[branch]} />
          ) },
          { label: "Trails & map", content: <div className="aspect-video rounded-card bg-brand-50 p-6 text-sm text-ink/60">Embed a trail map here.</div> },
        ]} />
      </Section>
    </>
  );
}
