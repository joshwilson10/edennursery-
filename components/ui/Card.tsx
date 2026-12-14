import Link from "next/link";
import type { ReactNode } from "react";

export function Card({
  title, children, href, eyebrow, footer,
}: { title: string; children?: ReactNode; href?: string; eyebrow?: string; footer?: ReactNode }) {
  const inner = (
    <>
      {/* Image placeholder — swap for next/image when you have photos */}
      <div className="aspect-[4/3] w-full rounded-t-card bg-gradient-to-br from-brand-100 to-earth-300" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">{eyebrow}</p>}
        <h3 className="font-heading text-xl text-brand-900">{title}</h3>
        {children && <div className="text-sm text-ink/80">{children}</div>}
        {footer && <div className="mt-auto pt-3">{footer}</div>}
      </div>
    </>
  );
  const cls = "flex flex-col overflow-hidden rounded-card bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md";
  return href ? <Link href={href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>;
}
