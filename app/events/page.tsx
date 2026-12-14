import { WireframePage } from "@/components/wireframe/WireframePage";
import { EventList } from "@/components/sections/EventList";
import { events } from "@/lib/content/events";
import { branches } from "@/lib/content/branches";

export const metadata = { title: "Calendar" };

export default function EventsPage() {
  return (
    <WireframePage title="Calendar" count={3}
      content={{ 1: <EventList events={events} branches={branches} /> }} />
  );
}
