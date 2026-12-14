import type { MembershipTier } from "@/types";

// Donation buttons on /support/donate (in cents)
export const donationAmounts = [2500, 5000, 10000, 25000];

// Yearly memberships on /support/membership. Prices are created on the fly in Stripe Checkout,
// so you don't need to set up products in the Stripe dashboard to start.
export const membershipTiers: MembershipTier[] = [
  { id: "individual", name: "Individual", amountCents: 4000,
    perks: ["Member pricing on programs", "Free equipment lending", "Weekly newsletter"] },
  { id: "household", name: "Household", amountCents: 7500,
    perks: ["Everything in Individual", "Covers everyone in your home", "Member-only events"] },
  { id: "supporter", name: "Supporter", amountCents: 15000,
    perks: ["Everything in Household", "Two guest passes for programs", "Recognition in annual report"] },
];

export const getTier = (id: string) => membershipTiers.find((t) => t.id === id);

export const waysToGive = [
  { title: "Donate Now", body: "A one-time or monthly gift keeps trails and programs free.", href: "/support/donate" },
  { title: "Become a Member", body: "Yearly membership with perks for you and your household.", href: "/support/membership" },
  { title: "Legacy Giving", body: "Include us in your estate plans.", href: "/support#legacy" },
  { title: "Corporate Partners", body: "Sponsor an event or bring your team to volunteer.", href: "/support#corporate" },
  { title: "Wish List", body: "Donate gear and supplies we need.", href: "/support#wish-list" },
];
