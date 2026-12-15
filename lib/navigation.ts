import type { NavGroup } from "@/types";

// The top menu (header, mobile menu and footer) is built from this list.
// Add `children: [{ label, href }]` to any item to give it a dropdown.
export const mainNav: NavGroup[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Past Projects", href: "/past-projects" },
  { label: "Get a Quote", href: "/get-a-quote" },
  { label: "Donate", href: "/support/donate" },
];
