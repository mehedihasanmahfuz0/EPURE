"use client";

import { Container } from "@/components/ui/container";
import { SectionHeader } from "./section-header";
import { ProductCard } from "@/components/product/product-card";
import { ProductGridSkeleton } from "@/components/ui/skeleton";
import { useFlashSaleProducts } from "@/hooks/use-data";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Carousel } from "@/components/ui/carousel";

function useCountdown(target: string) {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(target).getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  const s = Math.floor(left / 1000);
  return {
    h: Math.floor(s / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function FlashSaleSection() {
  const { data: products, isLoading } = useFlashSaleProducts(8);
  const { h, m, s } = useCountdown("2026-08-15T23:59:59Z");

  const units = [
    { value: h, label: "Hours" },
    { value: m, label: "Minutes" },
    { value: s, label: "Seconds" },
  ];

  return (
    <section className="bg-title-glow">
      <Container className="py-12 sm:py-16 xl:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Limited time"
            title="Flash Sale — Up to 30% Off"
            description="Selected styles, marked down for the weekend only. When they're gone, they're gone."
            href="/category/sale"
            linkLabel="Shop the sale"
          />
          <div className="flex items-center gap-3" role="timer" aria-label="Sale ends in">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="flex min-w-16 flex-col items-center rounded-md border border-border bg-surface px-3 py-2.5 shadow-card"
              >
                <motion.span
                  key={unit.value}
                  initial={{ opacity: 0.4, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-2xl font-semibold tabular-nums text-ink"
                >
                  {pad(unit.value)}
                </motion.span>
                <span className="text-[10px] uppercase tracking-widest text-ink-muted">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10">
          {isLoading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <Carousel
              ariaLabel="Flash sale products"
              slideClassName="w-full sm:w-[48%] lg:w-[23%]"
            >
              {products?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </Carousel>
          )}
        </div>
      </Container>
    </section>
  );
}