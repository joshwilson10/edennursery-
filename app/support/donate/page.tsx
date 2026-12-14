import { PageHeader } from "@/components/ui/PageHeader";
import { DonateForm } from "@/components/payments/DonateForm";

export const metadata = { title: "Donate" };

export default function DonatePage() {
  return (
    <>
      <PageHeader eyebrow="Support" title="Give a gift of nature"
        intro="Every gift keeps our trails, parks and programs open to everyone." />
      <div className="container grid gap-10 py-14 md:grid-cols-2">
        <div className="prose-body max-w-prose text-ink/80">
          <p>Explain where donations go and the impact of each amount.</p>
          <p>Signed-in donors can see and manage monthly gifts from their account page.</p>
        </div>
        <DonateForm />
      </div>
    </>
  );
}
