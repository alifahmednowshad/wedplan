"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AuthField, PasswordField } from "@/components/auth/AuthFields";
import GoogleIcon from "@/components/auth/GoogleIcon";
import { emailRegex } from "@/lib/validation";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const next: typeof errors = {};
    if (!emailRegex.test(email))
      next.email = "Please enter a valid email address.";
    if (!password) next.password = "Password is required.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      // TODO: Better Auth দিয়ে লগইন (পরের ধাপে)
      toast.info("Sign in will be connected to Better Auth in the next step.");
    } catch {
      toast.error("Sign in failed. Please check your details and try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleGoogle() {
    // TODO: Better Auth Google লগইন (পরের ধাপে)
    toast.info("Google sign in will be connected in the next step.");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <AuthField
        label="Email Address"
        icon={Mail}
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <PasswordField
        label="Password"
        icon={Lock}
        autoComplete="current-password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
      />

      <Button
        type="submit"
        disabled={loading}
        className="h-12 w-full text-base font-semibold"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" /> Signing in...
          </>
        ) : (
          "Sign In"
        )}
      </Button>

      <div className="flex items-center gap-3 text-small text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> Or continue with{" "}
        <span className="h-px flex-1 bg-border" />
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={handleGoogle}
        className="h-12 w-full text-base font-semibold"
      >
        <GoogleIcon /> Continue with Google
      </Button>

      <p className="text-center text-small text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-rose hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}
