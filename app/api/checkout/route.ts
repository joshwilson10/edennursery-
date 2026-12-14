import { auth } from "@clerk/nextjs/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getOrCreateStripeCustomer } from "@/lib/customer";
import { getTier } from "@/lib/content/support";
import { authEnabled, paymentsEnabled } from "@/lib/auth-enabled";

type Body =
  | { kind: "donation"; amountCents: number; recurring: boolean }
  | { kind: "membership"; tierId: string };

export async function POST(req: Request) {
  const origin = new URL(req.url).origin;
  if (!paymentsEnabled) return Response.json({ error: "Payments are not set up yet." }, { status: 503 });
  const { userId } = authEnabled ? await auth() : { userId: null };
  let body: Body;
  try { body = (await req.json()) as Body; } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }

  const params: Stripe.Checkout.SessionCreateParams = {
    success_url: `${origin}/support/thank-you?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}${body.kind === "membership" ? "/support/membership" : "/support/donate"}`,
    line_items: [],
  };

  if (body.kind === "donation") {
    const cents = Math.round(Number(body.amountCents));
    if (!Number.isFinite(cents) || cents < 100 || cents > 10_000_000) {
      return Response.json({ error: "Enter an amount between $1 and $100,000." }, { status: 400 });
    }
    const metadata = { kind: "donation", userId: userId ?? "" };
    params.mode = body.recurring ? "subscription" : "payment";
    params.line_items = [{
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: cents,
        product_data: { name: body.recurring ? "Monthly donation" : "Donation" },
        ...(body.recurring ? { recurring: { interval: "month" as const } } : {}),
      },
    }];
    params.metadata = metadata;
    if (body.recurring) params.subscription_data = { metadata };
    else params.submit_type = "donate";
  } else if (body.kind === "membership") {
    if (!userId) return Response.json({ error: "Please sign in to become a member." }, { status: 401 });
    const tier = getTier(body.tierId);
    if (!tier) return Response.json({ error: "Unknown membership level." }, { status: 400 });
    const metadata = { kind: "membership", userId, tierId: tier.id };
    params.mode = "subscription";
    params.line_items = [{
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: tier.amountCents,
        product_data: { name: `${tier.name} Membership` },
        recurring: { interval: "year" },
      },
    }];
    params.metadata = metadata;
    params.subscription_data = { metadata };
  } else {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  // Signed-in visitors get their gifts linked to their account.
  if (userId) params.customer = await getOrCreateStripeCustomer(userId);

  try {
    const session = await getStripe().checkout.sessions.create(params);
    return Response.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error", err);
    return Response.json({ error: "Payment service unavailable. Please try again." }, { status: 500 });
  }
}
