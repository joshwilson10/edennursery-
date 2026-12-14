import type { Page } from "@/types";

// SAMPLE CONTENT — each item becomes a page at /about/{slug}.
export const aboutPages: Page[] = [
  { slug: "mission", title: "Mission, Vision & Values", intro: "Why we exist.", body: "Write your mission, vision and values here." },
  { slug: "history", title: "History", intro: "How we got here.", body: "Tell your story as a timeline." },
  { slug: "staff", title: "Our Staff", intro: "The people behind the trails.", body: "List staff here." },
  { slug: "board", title: "Our Board", intro: "Our board of directors.", body: "List board members here." },
  { slug: "careers", title: "Careers", intro: "Work with us.", body: "List open roles here." },
];

export const getAboutPage = (slug: string) => aboutPages.find((p) => p.slug === slug);
