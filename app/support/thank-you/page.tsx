import { WireframePage } from "@/components/wireframe/WireframePage";
import { ButtonLink } from "@/components/ui/Button";
import { getStripe, formatUSD } from "@/lib/stripe";

export const metadata = { title: "Thank You" };

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  let amount: string | null = null;
  if (session_id && process.env.STRIPE_SECRET_KEY) {
    try {
      const s = await getStripe().checkout.sessions.retrieve(session_id);
      if (s.amount_total) amount = formatUSD(s.amount_total);
    } catch { /* show generic thanks */ }
  }
  return (
    <WireframePage title="Thank You" count={2} content={{
      1: (
        <div className="space-y-4">
          {amount && <p className="text-lg font-semibold text-brand-700">Amount received: {amount}</p>}
          <div className="flex gap-3">
            <ButtonLink href="/">Home</ButtonLink>
            <ButtonLink href="/account" variant="secondary">My account</ButtonLink>
          </div>
        </div>
      ),
    }} />
  );
}
