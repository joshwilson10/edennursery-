import { notFound } from "next/navigation";
import { WireframePage } from "@/components/wireframe/WireframePage";
import { branches, getBranch } from "@/lib/content/branches";

export const generateStaticParams = () => branches.map((item) => ({ slug: item.slug }));

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getBranch((await params).slug);
  if (!item) notFound();
  return <WireframePage title={item.name} count={3} />;
}
