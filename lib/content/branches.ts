import type { Branch } from "@/types";

// SAMPLE CONTENT — replace names, addresses and hours with your own.
export const branches: Branch[] = [
  {
    slug: "riverside",
    name: "Riverside Branch",
    address: "100 River Rd, Your City, ST 00000",
    hours: "Tue–Sat 9am–5pm · Sun 10am–4pm · Trails open daily dawn to dusk",
    summary: "Wooded river trails, a climbing wall and our largest nature center.",
    features: ["Free trails", "Equipment lending", "Venue rental", "Restrooms"],
  },
  {
    slug: "parkside",
    name: "Parkside Branch",
    address: "200 Park Ave, Your City, ST 00000",
    hours: "Tue–Sat 9am–5pm · Trails open daily dawn to dusk",
    summary: "A neighborhood park with a pond, gardens and family programs.",
    features: ["Free trails", "Community garden", "Venue rental"],
  },
  {
    slug: "valley",
    name: "Valley Branch",
    address: "300 Valley St, Your City, ST 00000",
    hours: "Tue–Sat 9am–5pm · Trails open daily dawn to dusk",
    summary: "Restored prairie, bike trails and a hub for outdoor adventures.",
    features: ["Free trails", "Bike trail access", "Venue rental"],
  },
];

export const getBranch = (slug: string) => branches.find((b) => b.slug === slug);
