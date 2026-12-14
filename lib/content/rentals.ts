import type { Rental } from "@/types";

// SAMPLE CONTENT
export const rentals: Rental[] = [
  { slug: "venue-rentals", title: "Venue Rentals", summary: "Meeting rooms and event halls surrounded by nature.",
    body: "Describe spaces, capacity, pricing and how to request a date." },
  { slug: "weddings", title: "Weddings", summary: "Celebrate your day among the trees.",
    body: "Describe wedding packages." },
  { slug: "birthday-parties", title: "Birthday Parties", summary: "Naturalist-led parties for kids.",
    body: "Describe party themes, ages and pricing." },
];

export const getRental = (slug: string) => rentals.find((r) => r.slug === slug);
