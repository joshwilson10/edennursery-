"use client";
import Link from "next/link";
import { useState } from "react";
import { mainNav } from "@/lib/navigation";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Open menu"
        className="rounded-lg p-2 text-2xl text-brand-900"
      >
        {open ? "×" : "☰"}
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[80vh] overflow-y-auto border-t bg-white shadow-lg">
          <div className="container py-4">
            {mainNav.map((group) => (
              <details key={group.label} className="border-b border-black/5 py-2">
                <summary className="cursor-pointer list-none py-2 font-semibold text-brand-900">{group.label}</summary>
                <ul className="pb-2 pl-3">
                  {group.children.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} onClick={() => setOpen(false)} className="block py-1.5 text-sm text-ink/80">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <Link href="/support/donate" onClick={() => setOpen(false)}
              className="mt-4 block rounded-full bg-brand-500 py-3 text-center font-semibold text-white">
              Donate
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
