import { PageHeader, Section } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { SupportGrid } from "@/components/sections/SupportGrid";

export const metadata = { title: "Support" };

export default function SupportPage() {
  return (
    <>
      <PageHeader eyebrow="Support" title="Help keep nature within reach"
        intro="Trails and parks stay free because of people like you.">
        <ButtonLink href="/support/donate">Donate Now</ButtonLink>
        <ButtonLink href="/support/membership" variant="secondary">Become a Member</ButtonLink>
      </PageHeader>
      <SupportGrid />
      <div id="legacy"><Section title="Legacy Giving" tone="earth"><p className="max-w-prose">Describe planned giving options.</p></Section></div>
      <div id="corporate"><Section title="Corporate Partners"><p className="max-w-prose">Describe sponsorships and group volunteering.</p></Section></div>
      <div id="wish-list"><Section title="Wish List" tone="earth"><p className="max-w-prose">List supplies you need.</p></Section></div>
    </>
  );
}
