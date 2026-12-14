import { PageHeader } from "@/components/ui/PageHeader";
import { BranchCards } from "@/components/sections/BranchCards";

export const metadata = { title: "Branches" };

export default function BranchesPage() {
  return (
    <>
      <PageHeader eyebrow="Plan a visit" title="Our Branches"
        intro="Each branch sits in a green space that's free to explore." />
      <BranchCards title="Choose a branch" />
    </>
  );
}
