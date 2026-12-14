import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ManageBillingButton } from "@/components/payments/ManageBillingButton";
import { getTier } from "@/lib/content/support";
import type { MembershipMetadata } from "@/types";

export const metadata = { title: "My account" };

// Protected by middleware.ts — only signed-in users get here.
export default async function AccountPage() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  const { membership } = (user.publicMetadata ?? {}) as MembershipMetadata;
  const active = membership?.status === "active" || membership?.status === "trialing";

  return (
    <>
      <PageHeader eyebrow="My account" title={`Hi ${user.firstName ?? "there"}!`} />
      <div className="container grid gap-6 py-14 md:grid-cols-2">
        <section className="rounded-card bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="font-heading text-2xl text-brand-900">Membership</h2>
          {membership ? (
            <div className="mt-4 space-y-2">
              <p>{getTier(membership.tier)?.name ?? membership.tier} membership <Badge>{membership.status}</Badge></p>
              {membership.renewsAt && active && (
                <p className="text-sm text-ink/70">Renews {new Date(membership.renewsAt).toLocaleDateString()}</p>
              )}
            </div>
          ) : (
            <p className="mt-4 text-ink/70">You're not a member yet.</p>
          )}
          {!active && <ButtonLink href="/support/membership" className="mt-6">Become a member</ButtonLink>}
        </section>
        <section className="rounded-card bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="font-heading text-2xl text-brand-900">Billing & gifts</h2>
          <p className="mt-4 text-sm text-ink/70">Update your card, cancel recurring gifts and download receipts.</p>
          <div className="mt-6"><ManageBillingButton /></div>
        </section>
      </div>
    </>
  );
}
