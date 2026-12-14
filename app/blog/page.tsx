import { PageHeader, Section } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { posts } from "@/lib/content/blog";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <>
      <PageHeader eyebrow="Blog" title="Stories from the trails" />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Card key={p.slug} title={p.title} eyebrow={`${p.author} · ${p.date}`} href={`/blog/${p.slug}`}>{p.excerpt}</Card>
          ))}
        </div>
      </Section>
    </>
  );
}
