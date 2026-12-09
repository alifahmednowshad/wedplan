"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-secondary via-background to-background">
      <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="text-caption font-semibold uppercase tracking-[0.14em] text-rose">
            Wedding Planning Platform
          </span>
          <h1>Your Dream Wedding Starts Here.</h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Discover trusted photographers, venues, florists, caterers and
            stylists. Compare services and send booking requests in a few
            clicks.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 px-6 text-base font-semibold"
            >
              <Link href="/services">
                Explore Wedding Services <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-6 text-base font-semibold"
            >
              <Link href="/sign-up">Become a Vendor</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto h-80 w-full max-w-md overflow-hidden rounded-t-[200px] rounded-b-3xl bg-gradient-to-br from-primary via-rose to-soft-rose sm:h-96 lg:h-[480px] lg:max-w-none"
        >
          {/* ছবি বসাতে চাইলে নিচের কমেন্ট খুলুন:
          <Image src="/images/hero.jpg" alt="Wedding couple" fill priority className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
          */}
        </motion.div>
      </div>
    </section>
  );
}
