"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav } from "@/lib/navigation";

// Desktop menu. Plain links; items with children open a dropdown on hover/click.
export function NavMenu() {
  const [open, setOpen] = useState<string | null>(null);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkCls = (href: string) =>
    `flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold hover:bg-brand-50 ${
      isActive(href) ? "bg-brand-50 text-brand-700" : "text-brand-900"
    }`;

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {mainNav.map((item) =>
          item.children?.length ? (
            <li key={item.label} className="relative"
              onMouseEnter={() => setOpen(item.label)} onMouseLeave={() => setOpen(null)}>
              <button className={linkCls(item.href)} aria-expanded={open === item.label}
                onClick={() => setOpen(open === item.label ? null : item.label)}>
                {item.label} <span aria-hidden className="text-xs">▾</span>
              </button>
              {open === item.label && (
                <ul className="absolute left-0 top-full z-40 min-w-60 rounded-card bg-white p-2 shadow-lg ring-1 ring-black/5">
                  {item.children.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} onClick={() => setOpen(null)}
                        className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-brand-50 hover:text-brand-700">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ) : (
            <li key={item.label}>
              <Link href={item.href} className={linkCls(item.href)}>{item.label}</Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
