import { notFound } from "next/navigation";
import { WireframePage } from "@/components/wireframe/WireframePage";
import { aboutPages, getAboutPage } from "@/lib/content/about";

export const generateStaticParams = () => aboutPages.map((item) => ({ slug: item.slug }));

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getAboutPage((await params).slug);
  if (!item) notFound();
  return <WireframePage title={item.title} count={3} />;
}
