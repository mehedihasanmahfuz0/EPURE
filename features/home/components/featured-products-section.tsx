"use client";

import { Container } from "@/components/ui/container";
import { SectionHeader } from "./section-header";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";
import { ProductGridSkeleton } from "@/components/ui/skeleton";
import { useFeaturedProducts } from "@/hooks/use-data";

export function FeaturedProductsSection() {
  const { data: products, isLoading } = useFeaturedProducts(8);

  return (
    <section className="bg-surface">
      <Container className="py-16 sm:py-20">
        <SectionHeader
          eyebrow="The edit"
          title="Key Benefits of Featured Pieces"
          description="Our most-loved selection of the season — edited for versatility, quality and everyday polish."
          href="/category/luxury"
          linkLabel="Browse the edit"
        />
        <div className="mt-10">
          {isLoading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <Carousel
              ariaLabel="Featured products"
              slideClassName="w-[72%] sm:w-[46%] lg:w-[30%] xl:w-[23%]"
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