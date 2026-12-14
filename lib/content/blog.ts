import type { Post } from "@/types";

// SAMPLE CONTENT
export const posts: Post[] = [
  { slug: "tracking-monarchs", title: "Tracking the Monarch Migration", author: "Staff Naturalist", date: "2026-11-20",
    excerpt: "What our volunteers learned tagging monarchs this fall.", body: "Full post text goes here." },
  { slug: "native-gardens", title: "Why Native Gardens Matter", author: "Land Team", date: "2026-11-02",
    excerpt: "Small yards can make a big difference for pollinators.", body: "Full post text goes here." },
  { slug: "rare-bee-sighting", title: "A Rare Bee Sighting", author: "Research Team", date: "2026-10-15",
    excerpt: "An endangered bumblebee turned up in our gardens.", body: "Full post text goes here." },
  { slug: "solstice-celebration", title: "Join Our Solstice Celebration", author: "Events Team", date: "2026-10-01",
    excerpt: "Lanterns, cider and a night walk on the longest night.", body: "Full post text goes here." },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
