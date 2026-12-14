import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { aboutPages, getAboutPage } from "@/lib/content/about";

export const generateStaticParams = () => aboutPages.map((p) => ({ slug: p.slug }));

export default async function AboutSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getAboutPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      <PageHeader eyebrow="About" title={page.title} intro={page.intro} />
      <article className="container prose-body max-w-prose py-14">{page.body}</article>
    </>
  );
}
