import { notFound } from "next/navigation";
import { WireframePage } from "@/components/wireframe/WireframePage";
import { posts, getPost } from "@/lib/content/blog";

export const generateStaticParams = () => posts.map((item) => ({ slug: item.slug }));

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getPost((await params).slug);
  if (!item) notFound();
  return <WireframePage title={item.title} count={3} />;
}
