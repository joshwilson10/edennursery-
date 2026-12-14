import { notFound } from "next/navigation";
import { WireframePage } from "@/components/wireframe/WireframePage";
import { events, getEvent } from "@/lib/content/events";

export const generateStaticParams = () => events.map((item) => ({ slug: item.slug }));

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getEvent((await params).slug);
  if (!item) notFound();
  return <WireframePage title={item.title} count={3} />;
}
