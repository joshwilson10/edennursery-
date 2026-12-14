import type { NavGroup } from "@/types";
import { branches } from "./content/branches";
import { programs } from "./content/programs";
import { rentals } from "./content/rentals";
import { aboutPages } from "./content/about";

// The whole menu (header dropdowns, mobile menu, footer columns) is built from this list.
export const mainNav: NavGroup[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      ...aboutPages.map((p) => ({ label: p.title, href: `/about/${p.slug}` })),
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    label: "Programs & Events",
    href: "/programs",
    children: [
      { label: "Calendar", href: "/events" },
      ...programs.map((p) => ({ label: p.title, href: `/programs/${p.slug}` })),
    ],
  },
  {
    label: "Branches",
    href: "/branches",
    children: branches.map((b) => ({ label: b.name, href: `/branches/${b.slug}` })),
  },
  {
    label: "Volunteer",
    href: "/volunteer",
    children: [{ label: "Volunteer With Us", href: "/volunteer" }],
  },
  {
    label: "Rentals & Parties",
    href: "/rentals",
    children: rentals.map((r) => ({ label: r.title, href: `/rentals/${r.slug}` })),
  },
  {
    label: "Support",
    href: "/support",
    children: [
      { label: "Donate Now", href: "/support/donate" },
      { label: "Become a Member", href: "/support/membership" },
      { label: "More Ways to Give", href: "/support" },
    ],
  },
];
