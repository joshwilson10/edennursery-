import { ButtonLink } from "@/components/ui/Button";

export function VolunteerCta() {
  return (
    <section className="bg-brand-700 text-white">
      <div className="container flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="font-heading text-3xl md:text-4xl">Upcoming Volunteer Opportunities</h2>
          <p className="mt-2 text-white/80">Pull invasives, lead hikes, help at events: there's a role for everyone.</p>
        </div>
        <ButtonLink href="/volunteer" variant="secondary">Browse Now</ButtonLink>
      </div>
    </section>
  );
}
