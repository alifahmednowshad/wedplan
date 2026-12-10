"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import {
  Search,
  CalendarCheck,
  Heart,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
  {
    step: "Step 1",
    icon: Search,
    title: "Discover",
    text: "Browse and find the wedding services you need.",
  },
  {
    step: "Step 2",
    icon: CalendarCheck,
    title: "Request a Booking",
    text: "Send a booking request to your chosen vendor.",
  },
  {
    step: "Step 3",
    icon: Heart,
    title: "Celebrate",
    text: "Confirm, get ready, and enjoy your dream wedding!",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-y scroll-mt-16">
      <div className="container-page">
        <SectionHeading
          title="How WedPlan Works"
          subtitle="Plan your wedding in three simple steps."
        />

        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-between md:gap-4">
          {steps.map((s, i) => (
            <Fragment key={s.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className="flex w-full max-w-xs flex-col items-center gap-4 text-center md:max-w-none md:flex-1 md:flex-row md:items-start md:text-left"
              >
                <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <s.icon className="size-9" strokeWidth={1.5} />
                </span>
                <div>
                  <span className="text-caption inline-block rounded-md bg-secondary px-2 py-0.5 font-medium text-primary">
                    {s.step}
                  </span>
                  <h3 className="mt-2 font-sans !text-xl font-semibold !text-foreground">
                    {s.title}
                  </h3>
                  <p className="text-small mt-1 text-muted-foreground">
                    {s.text}
                  </p>
                </div>
              </motion.div>

              {i < steps.length - 1 && (
                <>
                  <ArrowDown
                    className="size-6 text-primary md:hidden"
                    aria-hidden="true"
                  />
                  <ArrowRight
                    className="mt-7 hidden size-6 shrink-0 text-primary md:block"
                    aria-hidden="true"
                  />
                </>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
