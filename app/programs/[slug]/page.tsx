import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { getProgram, programs } from "@/lib/content/programs";

export const generateStaticParams = () => programs.map((p) => ({ slug: p.slug }));

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const program = getProgram((await params).slug);
  if (!program) notFound();
  return (
    <>
      <PageHeader eyebrow={program.audience} title={program.title} intro={program.summary}>
        <ButtonLink href="/events">See upcoming dates</ButtonLink>
      </PageHeader>
      <article className="container prose-body max-w-prose py-14">{program.body}</article>
    </>
  );
}
