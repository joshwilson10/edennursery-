import { notFound } from "next/navigation";
import { WireframePage } from "@/components/wireframe/WireframePage";
import { rentals, getRental } from "@/lib/content/rentals";

export const generateStaticParams = () => rentals.map((item) => ({ slug: item.slug }));

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getRental((await params).slug);
  if (!item) notFound();
  return <WireframePage title={item.title} count={3} />;
}
