import { PageHeader, Section } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { aboutPages } from "@/lib/content/about";
import { site } from "@/lib/site";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={`About ${site.name}`} intro={site.tagline} />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aboutPages.map((p) => <Card key={p.slug} title={p.title} href={`/about/${p.slug}`}>{p.intro}</Card>)}
          <Card title="Blog" href="/blog">News and stories from the trails.</Card>
        </div>
      </Section>
    </>
  );
}
