import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/PageHeader";
import { posts } from "@/lib/content/blog";

export function BlogPreview() {
  return (
    <Section title="Latest from our Blog" action={<ButtonLink href="/blog" variant="ghost">All posts →</ButtonLink>}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {posts.slice(0, 4).map((p) => (
          <Card key={p.slug} title={p.title} eyebrow={`${p.author} · ${p.date}`} href={`/blog/${p.slug}`}
            footer={<span className="text-sm font-semibold text-brand-700">Read More →</span>}>
            {p.excerpt}
          </Card>
        ))}
      </div>
    </Section>
  );
}
