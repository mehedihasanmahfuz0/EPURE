"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/icons/icons";

const heroImage =
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=2800";

export function HeroSection() {
  return (
    <section aria-label="Featured collection" className="relative">
      <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[21/9]">
        <Image
          src={heroImage}
          alt="Editorial campaign of the new season collection"
          fill
          sizes="100vw"
          priority
          className="absolute inset-0 object-cover object-[center_15%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

        <Container className="absolute inset-0 flex flex-col justify-end pb-12 sm:pb-14 lg:justify-center lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="max-w-xl"
          >
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/80">
              Autumn / Winter 2026
            </p>
            <h1 className="mt-4 text-white">
              Considered fashion,
              <br />
              endlessly wearable.
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-white/85">
              A curated edit of tailoring, knitwear and essentials — sourced for
              longevity, cut for movement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href="/category/new-in"
                size="lg"
                className="bg-white text-ink hover:bg-accent hover:text-accent-fg"
              >
                Shop New In <ArrowRight size={16} />
              </Button>
              <Button
                href="/category/women"
                size="lg"
                variant="outline"
                className="border-white/70 text-white hover:bg-white hover:text-ink"
              >
                Explore Women
              </Button>
            </div>
          </motion.div>
        </Container>
      </div>

      <div className="border-y border-border bg-surface">
        <Container className="grid grid-cols-2 gap-4 sm:grid-cols-4 py-6 sm:py-8">
          {[
            { value: "120+", label: "Designer labels" },
            { value: "48h", label: "Express delivery" },
            { value: "60", label: "Day returns" },
            { value: "4.8/5", label: "Average rating" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="font-display text-xl sm:text-2xl font-semibold text-ink">{stat.value}</span>
              <span className="text-sm text-ink-muted">{stat.label}</span>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}