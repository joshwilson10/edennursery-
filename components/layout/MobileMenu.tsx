"use client";
import Link from "next/link";
import { useState } from "react";
import { mainNav } from "@/lib/navigation";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="lg:hidden">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Open menu"
        className="rounded-lg p-2 text-2xl text-brand-900">
        {open ? "×" : "☰"}
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[80vh] overflow-y-auto border-t bg-white shadow-lg">
          <ul className="container py-4">
            {mainNav.map((item) => (
              <li key={item.label} className="border-b border-black/5">
                {item.children?.length ? (
                  <details className="py-2">
                    <summary className="cursor-pointer list-none py-2 font-semibold text-brand-900">{item.label}</summary>
                    <ul className="pb-2 pl-3">
                      {item.children.map((link) => (
                        <li key={link.href + link.label}>
                          <Link href={link.href} onClick={close} className="block py-1.5 text-sm text-ink/80">{link.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} onClick={close} className="block py-3 font-semibold text-brand-900">{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
