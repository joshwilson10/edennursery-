import { SignIn } from "@clerk/nextjs";
import { Slide } from "@/components/wireframe/Slide";

export default function SignInPage() {
  return (
    <>
      <Slide title="Sign In" />
      <div className="flex justify-center py-16"><SignIn /></div>
    </>
  );
}
