import { PageHeader } from "@/components/ui/PageHeader";
import { RentalCards } from "@/components/sections/RentalCards";

export const metadata = { title: "Rentals & Parties" };

export default function RentalsPage() {
  return (
    <>
      <PageHeader eyebrow="Rentals & Parties" title="Host your event in nature"
        intro="Meetings, weddings and birthday parties at our branches." />
      <RentalCards />
    </>
  );
}
