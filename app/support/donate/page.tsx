import { WireframePage } from "@/components/wireframe/WireframePage";
import { DonateForm } from "@/components/payments/DonateForm";

export const metadata = { title: "Donate" };

export default function DonatePage() {
  return <WireframePage title="Donate" count={3} content={{ 1: <div className="max-w-xl"><DonateForm /></div> }} />;
}
