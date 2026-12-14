// One place for the site's name, tagline, contact and social links.
export const site = {
  name: "Eden Nursery",
  tagline: "We connect people to nature and each other.",
  heroHeading: "Where nature is within reach.",
  announcement:
    "Holiday hours: buildings closed Dec 24–25. Parks and trails stay open.",
  email: "hello@example.org",
  phone: "(000) 000-0000",
  nonprofitNote: "Replace with your nonprofit / business statement.",
  social: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
