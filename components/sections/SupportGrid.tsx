import Link from "next/link";
import { Section } from "@/components/ui/PageHeader";
import { waysToGive } from "@/lib/content/support";

export function SupportGrid() {
  return (
    <Section title="Support Our Work">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {waysToGive.map((w) => (
          <Link key={w.title} href={w.href}
            className="rounded-card bg-brand-50 p-5 ring-1 ring-brand-100 transition hover:bg-brand-100">
            <p className="font-heading text-lg text-brand-900">{w.title}</p>
            <p className="mt-2 text-sm text-ink/70">{w.body}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
