"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Sparkles, RefreshCw, Truck } from "@/components/icons/icons";

const pillars = [
  {
    icon: Sparkles,
    title: "Responsible sourcing",
    body: "Natural, traceable fibres from mills we visit in person — linen, merino and Mongolian cashmere.",
  },
  {
    icon: RefreshCw,
    title: "Circular by design",
    body: "Repair guides, resale and recycling built into every purchase. Nothing sent to landfill.",
  },
  {
    icon: Truck,
    title: "Carbon-light delivery",
    body: "Consolidated shipments and electric last-mile where we can, with plastic-free packaging.",
  },
];

export function BrandStorySection() {
  return (
    <section className="bg-title-soft" id="story">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">Our story</p>
            <h2 className="mb-0 mt-4 text-balance">When to Use Slow, Considered Fashion</h2>
            <p className="mt-5 text-base leading-7 text-ink-muted">
              Épure began in a small atelier with a stubborn idea — that the most responsible thing
              a fashion house can do is make fewer, better things. Every piece is designed once,
              made in limited runs, and built to be worn for a decade, not a season.
            </p>
            <p className="mt-4 text-base leading-7 text-ink-muted">
              We work directly with family-owned mills and makers across Europe and Asia, paying
              fairly, seeing the seams, and never shipping a single item we wouldn&apos;t wear ourselves.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/category/luxury" variant="outline">
                Discover the craftspeople
              </Button>
            </div>
          </motion.div>

          <div className="space-y-4">
            {pillars.map(({ icon: Icon, title, body }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
                className="group flex gap-4 rounded-lg border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display mb-1 !text-lg !font-semibold text-ink">{title}</h3>
                  <p className="text-sm leading-6 text-ink-muted">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}