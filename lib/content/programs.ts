import type { Program } from "@/types";

// SAMPLE CONTENT — each item becomes a page at /programs/{slug}.
export const programs: Program[] = [
  { slug: "summer-camp", title: "Summer Camp", audience: "Families & Kids",
    summary: "Week-long outdoor camps for ages 4–14.",
    body: "Describe camp sessions, ages, dates, pricing and how to register." },
  { slug: "early-learners", title: "Early Learners", audience: "Families & Kids",
    summary: "Nature play for little ones and their grown-ups.",
    body: "Describe the early learners program." },
  { slug: "adventure-days", title: "Adventure Days", audience: "Adults & Teens",
    summary: "Paddling, skiing, climbing and more.",
    body: "Describe adventure outings and gear." },
  { slug: "environmental-education", title: "Environmental Education", audience: "Schools & Groups",
    summary: "Field trips and in-class lessons for schools.",
    body: "Describe school partnerships and booking." },
  { slug: "group-nature-experiences", title: "Group Nature Experiences", audience: "Schools & Groups",
    summary: "Custom outings for scouts, teams and organizations.",
    body: "Describe group bookings." },
];

export const programAudiences = ["Families & Kids", "Adults & Teens", "Schools & Groups"] as const;
export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);
