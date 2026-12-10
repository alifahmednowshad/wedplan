"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Loader2,
  Lock,
  Mail,
  Store,
  User,
  UserRound,
  Heart,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { AuthField, PasswordField } from "@/components/auth/AuthFields";
import GoogleIcon from "@/components/auth/GoogleIcon";
import { emailRegex, validatePassword } from "@/lib/validation";
import { cn } from "@/lib/utils";

type Role = "customer" | "vendor";
type Errors = Partial<
  Record<"name" | "email" | "password" | "confirm" | "image", string>
>;

const roles = [
  {
    value: "customer" as Role,
    title: "Customer",
    text: "Book wedding services",
    icon: Heart,
  },
  {
    value: "vendor" as Role,
    title: "Vendor",
    text: "Offer wedding services",
    icon: Store,
  },
];

const MAX_IMAGE_MB = 2;

export default function SignUpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState<Role>("customer");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (preview) URL.revokeObjectURL(preview);

    if (!f) {
      setFile(null);
      setPreview(null);
      return;
    }
    if (!f.type.startsWith("image/")) {
      setErrors((p) => ({ ...p, image: "Please choose an image file." }));
      e.target.value = "";
      return;
    }
    if (f.size > MAX_IMAGE_MB * 1024 * 1024) {
      setErrors((p) => ({
        ...p,
        image: `Image must be smaller than ${MAX_IMAGE_MB}MB.`,
      }));
      e.target.value = "";
      return;
    }
    setErrors((p) => ({ ...p, image: undefined }));
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    if (!emailRegex.test(email))
      next.email = "Please enter a valid email address.";
    const pwErr = validatePassword(password);
    if (pwErr) next.password = pwErr;
    if (confirm !== password) next.confirm = "Passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      // TODO: ১) file থাকলে ImgBB-তে আপলোড  ২) Better Auth দিয়ে রেজিস্ট্রেশন
      // পাঠাবে: { name, email, password, role, image }
      void file;
      toast.info("Sign up will be connected to Better Auth in the next step.");
    } catch {
      toast.error("Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleGoogle() {
    // TODO: Better Auth Google সাইন-আপ (role সহ)
    toast.info("Google sign up will be connected in the next step.");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <AuthField
        label="Full Name"
        icon={User}
        autoComplete="name"
        placeholder="Enter your full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />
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
      <div className="space-y-1.5">
        <PasswordField
          label="Password"
          icon={Lock}
          autoComplete="new-password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        {!errors.password && (
          <p className="text-caption text-muted-foreground">
            At least 6 characters, with one uppercase and one lowercase letter.
          </p>
        )}
      </div>
      <PasswordField
        label="Confirm Password"
        icon={Lock}
        autoComplete="new-password"
        placeholder="Re-enter your password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        error={errors.confirm}
      />

      {/* Profile image */}
      <div className="space-y-1.5">
        <Label htmlFor="avatar" className="font-semibold">
          Profile Image{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <div className="flex items-center gap-4">
          <span className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary text-primary">
            {preview ? (
              <Image
                src={preview}
                alt="Profile preview"
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <UserRound className="size-6" />
            )}
          </span>
          <input
            id="avatar"
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="block w-full text-sm text-muted-foreground file:mr-3 file:h-10 file:cursor-pointer file:rounded-lg file:border-0 file:bg-secondary file:px-4 file:font-semibold file:text-primary hover:file:bg-secondary/70"
          />
        </div>
        {errors.image && (
          <p className="text-small text-destructive">{errors.image}</p>
        )}
      </div>

      {/* Role */}
      <div className="space-y-1.5">
        <Label className="font-semibold">I&apos;m Joining as</Label>
        <div
          className="grid grid-cols-2 gap-3"
          role="radiogroup"
          aria-label="Account role"
        >
          {roles.map((r) => (
            <button
              key={r.value}
              type="button"
              role="radio"
              aria-checked={role === r.value}
              onClick={() => setRole(r.value)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-xl border-2 p-3 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                role === r.value
                  ? "border-primary bg-secondary"
                  : "border-border bg-card hover:border-soft-rose",
              )}
            >
              <r.icon className="size-6 text-primary" strokeWidth={1.6} />
              <span className="font-semibold">{r.title}</span>
              <span className="text-caption text-muted-foreground">
                {r.text}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-12 w-full text-base font-semibold"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" /> Creating account...
          </>
        ) : (
          "Sign Up"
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
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-rose hover:underline"
        >
          Sign In
        </Link>
      </p>
    </form>
  );
}
