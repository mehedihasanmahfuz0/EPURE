"use client";

import { Container } from "@/components/ui/container";
import { SectionHeader } from "./section-header";
import { ProductCard } from "@/components/product/product-card";
import { ProductGridSkeleton } from "@/components/ui/skeleton";
import { useNewArrivals } from "@/hooks/use-data";

export function NewArrivalsSection() {
  const { data: products, isLoading } = useNewArrivals(8);

  return (
    <section className="bg-surface">
      <Container className="py-16 sm:py-20">
        <SectionHeader
          eyebrow="Just landed"
          title="Key Benefits of New Arrivals"
          description="A weekly edit of the freshest silhouettes, fabrics and colour stories across the house."
          href="/category/new-in"
          linkLabel="Shop all new arrivals"
          align="center"
        />
        <div className="mt-10">
          {isLoading ? (
            <ProductGridSkeleton count={8} />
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