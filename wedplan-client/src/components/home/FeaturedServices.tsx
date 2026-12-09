import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import ServiceCard from "@/components/shared/ServiceCard";
import { sampleServices } from "@/lib/sample-services";
import type { Service } from "@/types/service";
import SectionHeading from "../shared/SectionHeading";

async function getFeatured(): Promise<Service[]> {
  const api = process.env.NEXT_PUBLIC_API_URL;
  if (!api) return sampleServices; // সার্ভার সেটআপ না হলে নমুনা

  try {
    const res = await fetch(`${api}/api/services?limit=6`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.services ?? data;
  } catch {
    return [];
  }
}

export async function FeaturedServices() {
  const services = await getFeatured();

  return (
    <section className="section-y bg-surface-alt">
      <div className="container-page">
        <SectionHeading
          title="Featured Wedding Services"
          subtitle="Handpicked services from verified vendors for your special day."
        />

        {services.length === 0 ? (
          <p className="py-10 text-center text-muted-foreground">
            No services available right now. Please check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <ServiceCard key={s._id} service={s} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Button asChild variant="outline" className="h-12 px-6 font-semibold">
            <Link href="/services">
              View All Services <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function FeaturedServicesSkeleton() {
  return (
    <section className="section-y bg-surface-alt">
      <div className="container-page grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </section>
  );
}
