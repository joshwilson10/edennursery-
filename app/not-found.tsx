import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container py-24 text-center">
      <h1 className="font-heading text-5xl text-brand-900">Trail not found</h1>
      <p className="mt-4 text-ink/70">The page you're looking for doesn't exist or has moved.</p>
      <ButtonLink href="/" className="mt-8">Back to home</ButtonLink>
    </div>
  );
}
