import type { ReactNode } from "react";

// Uses native <details>, so it works without JavaScript.
export function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="divide-y divide-black/10 rounded-card bg-white ring-1 ring-black/5">
      {items.map((item) => (
        <details key={item.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-brand-900">
            {item.q}
            <span className="transition group-open:rotate-45">+</span>
          </summary>
          <div className="pt-3 text-sm text-ink/80">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
