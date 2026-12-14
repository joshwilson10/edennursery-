import { auth } from "@clerk/nextjs/server";
import { getStripe } from "@/lib/stripe";
import { getStripeCustomerId } from "@/lib/customer";
import { authEnabled, paymentsEnabled } from "@/lib/auth-enabled";

export async function POST(req: Request) {
  if (!authEnabled || !paymentsEnabled) return Response.json({ error: "Billing is not set up yet." }, { status: 503 });
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Please sign in." }, { status: 401 });

  const customer = await getStripeCustomerId(userId);
  if (!customer) return Response.json({ error: "No billing history yet." }, { status: 400 });

  const session = await getStripe().billingPortal.sessions.create({
    customer,
    return_url: `${new URL(req.url).origin}/account`,
  });
  return Response.json({ url: session.url });
}
