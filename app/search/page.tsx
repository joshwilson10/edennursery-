import { PageHeader } from "@/components/ui/PageHeader";
import { SearchBox } from "./SearchBox";
import { programs } from "@/lib/content/programs";
import { events } from "@/lib/content/events";
import { branches } from "@/lib/content/branches";
import { posts } from "@/lib/content/blog";
import { rentals } from "@/lib/content/rentals";
import { aboutPages } from "@/lib/content/about";

export const metadata = { title: "Search" };

// Simple site search over the content files.
export default function SearchPage() {
  const index = [
    ...programs.map((p) => ({ title: p.title, text: p.summary, href: `/programs/${p.slug}`, type: "Program" })),
    ...events.map((e) => ({ title: e.title, text: e.summary, href: `/events/${e.slug}`, type: "Event" })),
    ...branches.map((b) => ({ title: b.name, text: b.summary, href: `/branches/${b.slug}`, type: "Branch" })),
    ...posts.map((p) => ({ title: p.title, text: p.excerpt, href: `/blog/${p.slug}`, type: "Blog" })),
    ...rentals.map((r) => ({ title: r.title, text: r.summary, href: `/rentals/${r.slug}`, type: "Rental" })),
    ...aboutPages.map((p) => ({ title: p.title, text: p.intro, href: `/about/${p.slug}`, type: "About" })),
  ];
  return (
    <>
      <PageHeader title="Search" />
      <div className="container py-10"><SearchBox index={index} /></div>
    </>
  );
}
