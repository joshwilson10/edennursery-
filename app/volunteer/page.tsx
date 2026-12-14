import { PageHeader, Section } from "@/components/ui/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
import { EventList } from "@/components/sections/EventList";
import { events } from "@/lib/content/events";
import { branches } from "@/lib/content/branches";

export const metadata = { title: "Volunteer" };

export default function VolunteerPage() {
  return (
    <>
      <PageHeader eyebrow="Volunteer" title="Volunteer with us"
        intro="Restore habitat, help with programs and meet your neighbors." />
      <Section title="Upcoming opportunities">
        <EventList events={events.filter((e) => e.audience === "Volunteers")} branches={branches} />
      </Section>
      <Section title="Common questions" tone="earth">
        <Accordion items={[
          { q: "Do I need experience?", a: "No. We train you on site." },
          { q: "What should I wear?", a: "Closed-toe shoes and clothes that can get dirty." },
          { q: "Can groups volunteer together?", a: "Yes. Contact us to book a group day." },
        ]} />
      </Section>
    </>
  );
}
