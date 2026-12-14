import { PageHeader } from "@/components/ui/PageHeader";
import { EventList } from "@/components/sections/EventList";
import { events } from "@/lib/content/events";
import { branches } from "@/lib/content/branches";

export const metadata = { title: "Calendar" };

export default function EventsPage() {
  return (
    <>
      <PageHeader eyebrow="Programs & Events" title="Calendar" intro="Find something to do this week." />
      <div className="container py-14"><EventList events={events} branches={branches} /></div>
    </>
  );
}
