import { SignUp } from "@clerk/nextjs";
import { Slide } from "@/components/wireframe/Slide";
import { authEnabled } from "@/lib/auth-enabled";

export default function SignUpPage() {
  return (
    <>
      <Slide title="Sign Up" />
      <div className="flex justify-center py-16">{authEnabled ? <SignUp /> : <p>Accounts are coming soon.</p>}</div>
    </>
  );
}
