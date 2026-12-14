// Shared helper for client components: asks our API for a Stripe Checkout URL and goes there.
export type CheckoutRequest =
  | { kind: "donation"; amountCents: number; recurring: boolean }
  | { kind: "membership"; tierId: string };

export async function startCheckout(body: CheckoutRequest) {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error ?? "Could not start checkout");
  window.location.href = data.url;
}
