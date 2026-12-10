import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = { title: "Sign Up | WedPlan" };

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create Your Account"
      subtitle="Join WedPlan and start planning your perfect wedding today."
    >
      <SignUpForm />
    </AuthShell>
  );
}
