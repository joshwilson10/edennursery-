import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { setMembership } from "@/lib/customer";

// Stripe calls this after payments. It keeps the member's status in Clerk up to date.
export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !secret) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(await req.text(), signature, secret);
  } catch (err) {
    console.error("Stripe webhook signature failed", err);
    return new Response("Invalid signature", { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const s = event.data.object;
        if (s.metadata?.kind === "membership" && s.metadata.userId) {
          await setMembership(s.metadata.userId, { tier: s.metadata.tierId ?? "member", status: "active" });
        }
        break;
      }
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const sub = event.data.object;
        const { kind, userId, tierId } = sub.metadata ?? {};
        if (kind === "membership" && userId) {
          const periodEnd = sub.items.data[0]?.current_period_end;
          await setMembership(userId, {
            tier: tierId ?? "member",
            status: event.type === "customer.subscription.deleted" ? "canceled" : sub.status,
            renewsAt: periodEnd ? new Date(periodEnd * 1000).toISOString() : undefined,
          });
        }
        break;
      }
    }
  } catch (err) {
    console.error("Stripe webhook handler failed", err);
    return new Response("Handler error", { status: 500 });
  }

  return Response.json({ received: true });
}
