export type NavLink = { label: string; href: string; external?: boolean };
export type NavGroup = { label: string; href: string; children?: NavLink[] };

export type Branch = {
  slug: string;
  name: string;
  address: string;
  hours: string;
  summary: string;
  image?: string;
  features: string[];
};

export type Program = {
  slug: string;
  title: string;
  audience: "Families & Kids" | "Adults & Teens" | "Schools & Groups";
  summary: string;
  body: string;
};

export type EventItem = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2027-01-16"
  time: string;
  branch: string; // branch slug
  audience: string;
  price: string;
  summary: string;
};

export type Rental = { slug: string; title: string; summary: string; body: string };

export type Post = {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  body: string;
};

export type Page = { slug: string; title: string; intro: string; body: string };

export type MembershipTier = {
  id: string;
  name: string;
  amountCents: number; // charged yearly
  perks: string[];
};

// Stored on the Clerk user (publicMetadata) by the Stripe webhook
export type MembershipMetadata = {
  membership?: { tier: string; status: string; renewsAt?: string };
};
