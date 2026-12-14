import type { ReactNode } from "react";
import { ex } from "@/lib/placeholder";

// Numbered section: "1  Category 1", example text, then placeholder boxes
// (or your own content passed as children).
export function Category({ n, boxes = 3, children }: { n: number; boxes?: number; children?: ReactNode }) {
  const tinted = n % 2 === 0;
  return (
    <section className={tinted ? "bg-earth-100" : "bg-white"}>
      <div className="container py-14 md:py-20">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 font-heading text-2xl text-white">
            {n}
          </span>
          <h2 className="font-heading text-3xl text-brand-900 md:text-4xl">Category {n}</h2>
        </div>
        <p className="mt-4 max-w-prose text-ink/70">{ex(12)}</p>
        <div className="mt-8">
          {children ?? (
            <div className={`grid gap-6 ${boxes >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : boxes === 2 ? "md:grid-cols-2" : boxes === 1 ? "" : "md:grid-cols-3"}`}>
              {Array.from({ length: boxes }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-card bg-white shadow-sm ring-1 ring-black/5">
                  <div className="aspect-[4/3] bg-gradient-to-br from-brand-100 to-earth-300" />
                  <div className="p-5">
                    <p className="font-heading text-xl text-brand-900">{n}.{i + 1} {ex(1)}</p>
                    <p className="mt-2 text-sm text-ink/70">{ex(8)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
