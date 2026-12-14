"use client";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import type { Branch, EventItem } from "@/types";

// Calendar list with branch filter tabs.
export function EventList({ events, branches }: { events: EventItem[]; branches: Branch[] }) {
  const [branch, setBranch] = useState("all");
  const shown = events
    .filter((e) => branch === "all" || e.branch === branch)
    .sort((a, b) => a.date.localeCompare(b.date));
  const tabs = [{ slug: "all", name: "All branches" }, ...branches];

  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.slug} role="tab" aria-selected={branch === t.slug} onClick={() => setBranch(t.slug)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ring-1 ${
              branch === t.slug ? "bg-brand-500 text-white ring-brand-500" : "bg-white text-brand-700 ring-brand-100"
            }`}>
            {t.name}
          </button>
        ))}
      </div>
      <ul className="mt-8 divide-y divide-black/10 rounded-card bg-white ring-1 ring-black/5">
        {shown.map((e) => {
          const d = new Date(e.date + "T12:00:00");
          return (
            <li key={e.slug}>
              <Link href={`/events/${e.slug}`} className="flex gap-5 p-5 hover:bg-brand-50">
                <div className="w-16 shrink-0 text-center">
                  <p className="text-xs uppercase text-brand-500">{d.toLocaleDateString("en-US", { month: "short" })}</p>
                  <p className="font-heading text-3xl text-brand-900">{d.getDate()}</p>
                </div>
                <div>
                  <p className="font-semibold text-brand-900">{e.title}</p>
                  <p className="text-sm text-ink/70">{e.time} · {branches.find((b) => b.slug === e.branch)?.name}</p>
                  <div className="mt-2 flex gap-2"><Badge>{e.audience}</Badge><Badge>{e.price}</Badge></div>
                </div>
              </Link>
            </li>
          );
        })}
        {shown.length === 0 && <li className="p-5 text-sm text-ink/60">No events at this branch yet.</li>}
      </ul>
    </div>
  );
}
