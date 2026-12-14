import { WireframePage } from "@/components/wireframe/WireframePage";
import { MembershipTiers } from "@/components/payments/MembershipTiers";

export const metadata = { title: "Membership" };

export default function MembershipPage() {
  return <WireframePage title="Membership" count={3} content={{ 1: <MembershipTiers /> }} />;
}
