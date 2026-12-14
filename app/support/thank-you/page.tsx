import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { stripe, formatUSD } from "@/lib/stripe";

export const metadata = { title: "Thank you" };

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  let amount: string | null = null;
  let isMembership = false;
  if (session_id) {
    try {
      const s = await stripe.checkout.sessions.retrieve(session_id);
      if (s.amount_total) amount = formatUSD(s.amount_total);
      isMembership = s.metadata?.kind === "membership";
    } catch { /* show generic thanks */ }
  }
  return (
    <>
      <PageHeader eyebrow="Thank you" title={isMembership ? "Welcome, member!" : "Thank you for your gift!"}
        intro={amount ? `We received ${amount}. A receipt is on its way to your email.` : "A receipt is on its way to your email."}>
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/account" variant="secondary">My account</ButtonLink>
      </PageHeader>
    </>
  );
}
