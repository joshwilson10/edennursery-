import type { EventItem } from "@/types";

// SAMPLE CONTENT — later this can come from a CMS or calendar feed.
export const events: EventItem[] = [
  { slug: "winter-bird-walk", title: "Winter Bird Walk", date: "2027-01-09", time: "9:00–10:30am",
    branch: "riverside", audience: "All ages", price: "Free",
    summary: "Look and listen for winter birds along the river." },
  { slug: "snowshoe-sunday", title: "Snowshoe Sunday", date: "2027-01-17", time: "1:00–3:00pm",
    branch: "valley", audience: "Adults & Teens", price: "$10 / Members free",
    summary: "Borrow snowshoes and explore the prairie." },
  { slug: "family-nature-play", title: "Family Nature Play", date: "2027-01-23", time: "10:00–11:00am",
    branch: "parkside", audience: "Families & Kids", price: "Free",
    summary: "Stories, crafts and outdoor play for families." },
  { slug: "volunteer-workday", title: "Volunteer Land Workday", date: "2027-01-30", time: "9:00am–12:00pm",
    branch: "riverside", audience: "Volunteers", price: "Free",
    summary: "Help remove invasive species and restore habitat." },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);
