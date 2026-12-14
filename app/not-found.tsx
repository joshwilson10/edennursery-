import { Slide } from "@/components/wireframe/Slide";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Slide title="Page Not Found" />
      <div className="container py-14 text-center"><ButtonLink href="/">Back to home</ButtonLink></div>
    </>
  );
}
