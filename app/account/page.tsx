import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Slide } from "@/components/wireframe/Slide";
import { Category } from "@/components/wireframe/Category";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ManageBillingButton } from "@/components/payments/ManageBillingButton";
import { getTier } from "@/lib/content/support";
import type { MembershipMetadata } from "@/types";
import { authEnabled } from "@/lib/auth-enabled";
import { WireframePage } from "@/components/wireframe/WireframePage";

export const metadata = { title: "My account" };

// Protected by middleware.ts — only signed-in users get here.
export default async function AccountPage() {
  if (!authEnabled) return <WireframePage title="My Account" count={2} />;
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  const { membership } = (user.publicMetadata ?? {}) as MembershipMetadata;
  const active = membership?.status === "active" || membership?.status === "trialing";

  return (
    <>
      <Slide title="My Account" />
      <Category n={1}>
        <div className="rounded-card bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h3 className="font-heading text-2xl text-brand-900">Membership</h3>
          {membership ? (
            <div className="mt-4 space-y-2">
              <p>{getTier(membership.tier)?.name ?? membership.tier} membership <Badge>{membership.status}</Badge></p>
              {membership.renewsAt && active && (
                <p className="text-sm text-ink/70">Renews {new Date(membership.renewsAt).toLocaleDateString()}</p>
              )}
            </div>
          ) : (
            <p className="mt-4 text-ink/70">Not a member yet.</p>
          )}
          {!active && <ButtonLink href="/support/membership" className="mt-6">Become a member</ButtonLink>}
        </div>
      </Category>
      <Category n={2}>
        <ManageBillingButton />
      </Category>
    </>
  );
}
