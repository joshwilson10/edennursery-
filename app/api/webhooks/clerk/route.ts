import { verifyWebhook } from "@clerk/nextjs/webhooks";
import type { NextRequest } from "next/server";
import { getOrCreateStripeCustomer } from "@/lib/customer";

// Clerk calls this when someone signs up. We create their Stripe customer right away.
export async function POST(req: NextRequest) {
  try {
    const evt = await verifyWebhook(req); // uses CLERK_WEBHOOK_SIGNING_SECRET
    if (evt.type === "user.created") {
      await getOrCreateStripeCustomer(evt.data.id);
    }
    return new Response("ok");
  } catch (err) {
    console.error("Clerk webhook failed", err);
    return new Response("Webhook error", { status: 400 });
  }
}
