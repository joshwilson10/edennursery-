import { SignIn } from "@clerk/nextjs";
import { Slide } from "@/components/wireframe/Slide";
import { authEnabled } from "@/lib/auth-enabled";

export default function SignInPage() {
  return (
    <>
      <Slide title="Sign In" />
      <div className="flex justify-center py-16">{authEnabled ? <SignIn /> : <p>Accounts are coming soon.</p>}</div>
    </>
  );
}
