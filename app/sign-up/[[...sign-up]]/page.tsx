import { SignUp } from "@clerk/nextjs";
import { Slide } from "@/components/wireframe/Slide";

export default function SignUpPage() {
  return (
    <>
      <Slide title="Sign Up" />
      <div className="flex justify-center py-16"><SignUp /></div>
    </>
  );
}
