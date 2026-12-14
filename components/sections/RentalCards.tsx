import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/PageHeader";
import { rentals } from "@/lib/content/rentals";

export function RentalCards() {
  return (
    <Section title="Rentals & Parties" tone="earth">
      <div className="grid gap-6 md:grid-cols-3">
        {rentals.map((r) => <Card key={r.slug} title={r.title} href={`/rentals/${r.slug}`}>{r.summary}</Card>)}
      </div>
    </Section>
  );
}
