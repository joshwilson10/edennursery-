import { clerkClient } from "@clerk/nextjs/server";
import { getStripe } from "./stripe";
import type { MembershipMetadata } from "@/types";

// Links a Clerk user to a Stripe customer. The Stripe customer ID is stored in the
// user's privateMetadata (only the server can read it).
export async function getOrCreateStripeCustomer(userId: string): Promise<string> {
  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const existing = user.privateMetadata?.stripeCustomerId as string | undefined;
  if (existing) return existing;

  const customer = await getStripe().customers.create({
    email: user.emailAddresses[0]?.emailAddress,
    name: [user.firstName, user.lastName].filter(Boolean).join(" ") || undefined,
    metadata: { clerkUserId: userId },
  });
  await client.users.updateUserMetadata(userId, { privateMetadata: { stripeCustomerId: customer.id } });
  return customer.id;
}

export async function getStripeCustomerId(userId: string): Promise<string | undefined> {
  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  return user.privateMetadata?.stripeCustomerId as string | undefined;
}

// Saved on publicMetadata so pages can show membership status.
export async function setMembership(userId: string, membership: NonNullable<MembershipMetadata["membership"]>) {
  const client = await clerkClient();
  await client.users.updateUserMetadata(userId, { publicMetadata: { membership } });
}
