import { Block } from "@/components/blocks/Block";
import { ex } from "@/lib/placeholder";

export const metadata = { title: "About Us" };

// About Us = one Block: mission text + photo.
// Photo: upload to public/images/blocks/ and set image="/images/blocks/mission.jpg"
export default function AboutPage() {
  return (
    <Block eyebrow="About Us" title="Our Mission" image="/images/blocks/mission.jpg" imageAlt="Orange dahlias in bloom"
      cta={{ label: "Get a Quote", href: "/get-a-quote" }}>
      <p>{ex(14)}</p>
      <p>{ex(10)}</p>
    </Block>
  );
}
