import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Browse Services" },
  { href: "/sign-in", label: "Sign In" },
  { href: "/sign-up", label: "Sign Up" },
];

const socials = [
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://youtube.com", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-wine text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="font-heading text-3xl font-bold text-white">
            WedPlan
          </Link>
          <p className="text-small max-w-xs text-white/80">
            Discover trusted wedding vendors, explore beautiful services, and
            plan your special day effortlessly.
          </p>
        </div>

        <div>
          <h5 className="mb-4 !text-white">Quick Links</h5>
          <ul className="space-y-2">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-small text-white/80 hover:text-soft-rose"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="mb-4 !text-white">Contact</h5>
          <ul className="text-small space-y-3 text-white/80">
            <li className="flex items-center gap-2">
              <Mail className="size-4" /> support@wedplan.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4" /> +880 1XXX-XXXXXX
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4" /> Dhaka, Bangladesh
            </li>
          </ul>
        </div>

        <div>
          <h5 className="mb-4 !text-white">Follow Us</h5>
          <ul className="space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-small text-white/80 hover:text-soft-rose"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15 py-5 text-center">
        <p className="text-caption text-white/70">
          © {new Date().getFullYear()} WedPlan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
