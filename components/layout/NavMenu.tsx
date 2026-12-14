"use client";
import Link from "next/link";
import { useState } from "react";
import { mainNav } from "@/lib/navigation";

// Desktop menu: opens on hover and on click/keyboard focus.
export function NavMenu() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {mainNav.map((group) => (
          <li
            key={group.label}
            className="relative"
            onMouseEnter={() => setOpen(group.label)}
            onMouseLeave={() => setOpen(null)}
          >
            <button
              className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-brand-900 hover:bg-brand-50"
              aria-expanded={open === group.label}
              onClick={() => setOpen(open === group.label ? null : group.label)}
            >
              {group.label} <span aria-hidden className="text-xs">▾</span>
            </button>
            {open === group.label && (
              <ul className="absolute left-0 top-full z-40 min-w-60 rounded-card bg-white p-2 shadow-lg ring-1 ring-black/5">
                {group.children.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-brand-50 hover:text-brand-700"
                      onClick={() => setOpen(null)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
