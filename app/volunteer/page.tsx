import { WireframePage } from "@/components/wireframe/WireframePage";
import { Accordion } from "@/components/ui/Accordion";
import { ex } from "@/lib/placeholder";

export const metadata = { title: "Volunteer" };

export default function VolunteerPage() {
  return (
    <WireframePage title="Volunteer" count={3}
      content={{ 3: <Accordion items={[1, 2, 3].map((i) => ({ q: `${i}. ${ex(3)}`, a: ex(10) }))} /> }} />
  );
}
