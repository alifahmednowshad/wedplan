import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = { title: "Sign In | WedPlan" };

export default function SignInPage() {
  return (
    <AuthShell
      title="Welcome Back"
      subtitle="Sign in to your WedPlan account and continue planning your dream wedding."
    >
      <SignInForm />
    </AuthShell>
  );
}
