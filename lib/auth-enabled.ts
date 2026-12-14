// The site runs without Clerk/Stripe keys (preview mode). Add the keys in Vercel to switch features on.
export const authEnabled = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
export const paymentsEnabled = Boolean(process.env.STRIPE_SECRET_KEY);
