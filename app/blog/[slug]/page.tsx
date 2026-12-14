import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPost, posts } from "@/lib/content/blog";

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <PageHeader eyebrow={`${post.author} · ${post.date}`} title={post.title} intro={post.excerpt} />
      <article className="container prose-body max-w-prose py-14">{post.body}</article>
    </>
  );
}
