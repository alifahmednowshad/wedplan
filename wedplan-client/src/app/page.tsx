import { FeaturedServices, FeaturedServicesSkeleton } from "@/components/home/FeaturedServices";
import Hero from "@/components/home/Hero";
import WhyChoose from "@/components/home/WhyChoose";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      <Hero />
      <Suspense fallback={<FeaturedServicesSkeleton />}>
        <FeaturedServices />
      </Suspense>
      <WhyChoose />
    </>
  );
}
