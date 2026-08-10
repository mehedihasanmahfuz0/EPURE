"use client";

import { Container } from "@/components/ui/container";
import { SectionHeader } from "./section-header";
import { ProductCard } from "@/components/product/product-card";
import { ProductGridSkeleton } from "@/components/ui/skeleton";
import { useTrendingProducts } from "@/hooks/use-data";

export function TrendingSection() {
  const { data: products, isLoading } = useTrendingProducts(4);

  return (
    <section className="bg-title-soft">
      <Container className="py-16 sm:py-20">
        <SectionHeader
          eyebrow="Most wanted"
          title="How Trending Takes Shape"
          description="The pieces our community can't stop styling this month — restocked while they last."
          href="/category/streetwear"
          linkLabel="See what's hot"
        />
        <div className="mt-10">
          {isLoading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {products?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}