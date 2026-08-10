"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { useRecentlyViewed } from "@/hooks/use-data";
import { Carousel } from "@/components/ui/carousel";

const RECENTLY_VIEWED_KEY = "epure-recently-viewed";

export function RecentlyViewedSection({ currentProductId }: { currentProductId: string }) {
  const [ids] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const parsed: unknown = JSON.parse(window.localStorage.getItem(RECENTLY_VIEWED_KEY) ?? "[]");
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
    } catch {
      return [];
    }
  });
  const otherIds = ids.filter((id) => id !== currentProductId);
  const { data: products, isLoading } = useRecentlyViewed(otherIds, 8);

  if (!otherIds.length || (products && products.length === 0)) return null;

  return (
    <section aria-label="Recently viewed" className="bg-surface">
      <Container className="py-10 sm:py-14">
        <h2 className="mb-6 font-display !text-2xl !font-semibold text-ink sm:!text-3xl">
          Recently Viewed
        </h2>
        {isLoading ? (
          <Carousel ariaLabel="Recently viewed products" slideClassName="w-full sm:w-[48%] lg:w-[23%]">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-muted" />
            ))}
          </Carousel>
        ) : (
          <Carousel
            ariaLabel="Recently viewed products"
            slideClassName="w-full sm:w-[48%] lg:w-[23%]"
          >
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Carousel>
        )}
      </Container>
    </section>
  );
}