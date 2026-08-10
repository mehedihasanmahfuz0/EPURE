"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/icons/icons";

export function EditorialBannerSection() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <Container className="grid gap-8 py-16 sm:gap-10 sm:py-20 lg:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
            The Journal Edit
          </p>
          <h2 className="mt-4 text-primary-fg">
            Real Examples of Quiet Luxury
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-primary-fg/75">
            Restraint as a statement. Three looks that prove understated pieces outperform the brand —
            and why natural fibres lead the modern wardrobe.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/category/luxury" size="lg" className="bg-accent text-accent-fg hover:bg-accent-fg hover:text-accent">
              Explore Luxury <ArrowRight size={16} />
            </Button>
            <Button
              href="/category/luxury"
              size="lg"
              variant="outline"
              className="border-primary-fg/40 text-primary-fg hover:bg-white hover:text-primary"
            >
              Read the Story
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            "photo-1487412720507-e7ab37603c6f",
            "photo-1521302200778-33500795e128",
            "photo-1492707892479-7bc8d5a4ee93",
            "photo-1509631179647-0177331693ae",
          ].map((photo) => (
            <div key={photo} className="relative aspect-[3/4] overflow-hidden rounded-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&q=80&w=600`}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}