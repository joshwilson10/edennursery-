import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { getRental, rentals } from "@/lib/content/rentals";
import { site } from "@/lib/site";

export const generateStaticParams = () => rentals.map((r) => ({ slug: r.slug }));

export default async function RentalPage({ params }: { params: Promise<{ slug: string }> }) {
  const rental = getRental((await params).slug);
  if (!rental) notFound();
  return (
    <>
      <PageHeader eyebrow="Rentals & Parties" title={rental.title} intro={rental.summary}>
        <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent(rental.title + " inquiry")}`}>
          Request a date
        </ButtonLink>
      </PageHeader>
      <article className="container prose-body max-w-prose py-14">{rental.body}</article>
    </>
  );
}
