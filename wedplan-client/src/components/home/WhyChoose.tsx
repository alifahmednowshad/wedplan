"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CalendarCheck, Layers } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const items = [
  {
    icon: ShieldCheck,
    title: "Trusted Vendors",
    text: "Every service is reviewed by an admin before it appears publicly.",
  },
  {
    icon: CalendarCheck,
    title: "Simple Booking",
    text: "Request, confirm, and manage bookings with ease from your dashboard.",
  },
  {
    icon: Layers,
    title: "One Beautiful Plan",
    text: "All your wedding services in one platform, no endless searching.",
  },
];

export default function WhyChoose() {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="rounded-3xl bg-secondary/70 px-4 py-10 sm:px-8 md:py-12">
          <SectionHeading title="Why Couples Choose WedPlan" />

          <div className="grid gap-8 md:grid-cols-3 md:gap-0">
            {items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="flex items-start gap-4 md:px-8 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-soft-rose/50"
              >
                <item.icon
                  className="mt-1 size-10 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-sans !text-lg font-semibold !text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-small mt-1 text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
