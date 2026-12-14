import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/PageHeader";

const groups = [
  { title: "Families & Kids", body: "Camps, nature play and weekend adventures.", href: "/programs#families-kids" },
  { title: "Adults & Teens", body: "Outdoor skills, outings and workshops.", href: "/programs#adults-teens" },
  { title: "Volunteering", body: "Restore habitat and help run programs.", href: "/volunteer" },
];

export function ProgramCards() {
  return (
    <Section title="Programs and Events" action={<ButtonLink href="/events" variant="ghost">View calendar →</ButtonLink>}>
      <div className="grid gap-6 md:grid-cols-3">
        {groups.map((g) => <Card key={g.title} title={g.title} href={g.href}>{g.body}</Card>)}
      </div>
    </Section>
  );
}
