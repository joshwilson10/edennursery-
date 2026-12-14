import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, intro, children }: {
  eyebrow?: string; title: string; intro?: string; children?: ReactNode;
}) {
  return (
    <section className="bg-brand-50">
      <div className="container py-14 md:py-20">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-brand-500">{eyebrow}</p>}
        <h1 className="mt-2 font-heading text-4xl text-brand-900 md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-prose text-lg text-ink/80">{intro}</p>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ title, children, action, tone = "white" }: {
  title?: string; children: ReactNode; action?: ReactNode; tone?: "white" | "earth" | "brand";
}) {
  const bg = { white: "bg-white", earth: "bg-earth-100", brand: "bg-brand-700 text-white" }[tone];
  return (
    <section className={bg}>
      <div className="container py-14 md:py-20">
        {(title || action) && (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            {title && <h2 className={`font-heading text-3xl md:text-4xl ${tone === "brand" ? "" : "text-brand-900"}`}>{title}</h2>}
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
