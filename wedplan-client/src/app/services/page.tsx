import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import ServicesBrowser from "@/components/services/ServicesBrowser";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Browse Services | WedPlan",
  description: "Search and filter wedding services from trusted vendors.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero banner */}
      <section className="relative isolate overflow-hidden bg-gradient-to-r from-secondary via-background to-background">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-cover bg-center opacity-90 md:block"
          style={{ backgroundImage: "url(/images/decoration.jpg)" }}
        />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-background via-background/70 to-transparent md:block" />

        <div className="container-page py-10 md:py-14">
          <nav
            aria-label="Breadcrumb"
            className="text-small mb-4 flex items-center gap-1 text-muted-foreground"
          >
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-foreground">Browse Services</span>
          </nav>
          <h1>Browse Wedding Services</h1>
          <p className="mt-3 max-w-xl text-muted-foreground md:text-lg">
            Discover and book trusted wedding services from verified vendors for
            your special day.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-page">
          <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
            <ServicesBrowser />
          </Suspense>
        </div>
      </section>
    </>
  );
}
