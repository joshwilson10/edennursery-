import { PageHeader } from "@/components/ui/PageHeader";
import { MembershipTiers } from "@/components/payments/MembershipTiers";

export const metadata = { title: "Membership" };

export default function MembershipPage() {
  return (
    <>
      <PageHeader eyebrow="Support" title="Become a member"
        intro="Yearly membership supports our work and comes with perks for you and your household." />
      <div className="container py-14"><MembershipTiers /></div>
    </>
  );
}
