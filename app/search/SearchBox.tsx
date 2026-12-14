"use client";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";

type Item = { title: string; text: string; href: string; type: string };

export function SearchBox({ index }: { index: Item[] }) {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const results = term ? index.filter((i) => `${i.title} ${i.text}`.toLowerCase().includes(term)) : [];
  return (
    <div className="max-w-2xl">
      <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search programs, events, branches…"
        className="w-full rounded-full border border-black/15 px-5 py-3" />
      <ul className="mt-6 space-y-3">
        {results.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="block rounded-card p-4 ring-1 ring-black/5 hover:bg-brand-50">
              <Badge>{r.type}</Badge>
              <p className="mt-2 font-semibold text-brand-900">{r.title}</p>
              <p className="text-sm text-ink/70">{r.text}</p>
            </Link>
          </li>
        ))}
        {term && results.length === 0 && <li className="text-ink/60">No results for “{q}”.</li>}
      </ul>
    </div>
  );
}
