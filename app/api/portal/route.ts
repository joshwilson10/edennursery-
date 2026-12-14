import { auth } from "@clerk/nextjs/server";
import { stripe } from "@/lib/stripe";
import { getStripeCustomerId } from "@/lib/customer";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Please sign in." }, { status: 401 });

  const customer = await getStripeCustomerId(userId);
  if (!customer) return Response.json({ error: "No billing history yet." }, { status: 400 });

  const session = await stripe.billingPortal.sessions.create({
    customer,
    return_url: `${new URL(req.url).origin}/account`,
  });
  return Response.json({ url: session.url });
}
