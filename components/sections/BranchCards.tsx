import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/PageHeader";
import { branches } from "@/lib/content/branches";

export function BranchCards({ title = "Our Branches" }: { title?: string }) {
  return (
    <Section title={title}>
      <div className="grid gap-6 md:grid-cols-3">
        {branches.map((b) => (
          <Card
            key={b.slug}
            title={b.name}
            footer={
              <div className="flex flex-wrap gap-2">
                <ButtonLink href={`/branches/${b.slug}`}>Learn More</ButtonLink>
                <ButtonLink href="/rentals/venue-rentals" variant="secondary">Rent this Venue</ButtonLink>
              </div>
            }
          >
            <p>{b.summary}</p>
            <p className="mt-2 text-xs text-ink/60">{b.address}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
