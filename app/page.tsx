import { Hero } from "@/components/sections/Hero";
import { ProgramCards } from "@/components/sections/ProgramCards";
import { FeaturedEvent } from "@/components/sections/FeaturedEvent";
import { BranchCards } from "@/components/sections/BranchCards";
import { VolunteerCta } from "@/components/sections/VolunteerCta";
import { RentalCards } from "@/components/sections/RentalCards";
import { SupportGrid } from "@/components/sections/SupportGrid";
import { PhotoStrip } from "@/components/sections/PhotoStrip";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { NewsletterSignup } from "@/components/sections/NewsletterSignup";

// Home page — sections in order. Reorder or remove lines to change the page.
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProgramCards />
      <FeaturedEvent />
      <BranchCards />
      <VolunteerCta />
      <RentalCards />
      <SupportGrid />
      <PhotoStrip />
      <BlogPreview />
      <NewsletterSignup />
    </>
  );
}
