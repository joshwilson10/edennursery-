import { PageHeader, Section } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { programAudiences, programs } from "@/lib/content/programs";

export const metadata = { title: "Programs & Events" };
const anchor = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export default function ProgramsPage() {
  return (
    <>
      <PageHeader eyebrow="Programs & Events" title="Learn, play and explore outside"
        intro="Year-round programs for every age.">
        <ButtonLink href="/events">View the calendar</ButtonLink>
      </PageHeader>
      {programAudiences.map((aud, i) => (
        <div id={anchor(aud)} key={aud}>
          <Section title={aud} tone={i % 2 ? "earth" : "white"}>
            <div className="grid gap-6 md:grid-cols-3">
              {programs.filter((p) => p.audience === aud).map((p) => (
                <Card key={p.slug} title={p.title} href={`/programs/${p.slug}`}>{p.summary}</Card>
              ))}
            </div>
          </Section>
        </div>
      ))}
    </>
  );
}
