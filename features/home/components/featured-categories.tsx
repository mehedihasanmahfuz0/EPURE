"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "./section-header";
import { useCategories } from "@/hooks/use-data";
import { cn } from "@/utils/cn";

const featured = ["women", "men", "streetwear", "footwear", "accessories"];

const layouts: Record<string, string> = {
  women: "col-span-2 row-span-2",
  men: "col-span-1 row-span-1",
  streetwear: "col-span-1 row-span-1",
  footwear: "col-span-1 row-span-1",
  accessories: "col-span-1 row-span-1",
};

export function FeaturedCategories() {
  const { data: categories } = useCategories();

  const visible = (categories ?? []).filter((c) => featured.includes(c.slug));

  return (
    <section className="bg-surface">
      <Container className="py-12 sm:py-16 xl:py-20">
        <SectionHeader
          eyebrow="Shop by category"
          title="What Is Fashion Without Edit?"
          description="Five worlds, one considered point of view. Start where your wardrobe needs it most."
          href="/category/new-in"
          linkLabel="Browse all categories"
        />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {visible.map((category, index) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className={cn(
                "group relative overflow-hidden rounded-lg bg-muted transition-all duration-300 hover:-translate-y-1 hover:shadow-card",
                layouts[category.slug] ?? "col-span-1",
                index === 0 && "col-span-2 row-span-2"
              )}
            >
              <div className="aspect-[4/5] w-full">
                <Image
                  src={`https://images.unsplash.com/${categoryImage(category.slug)}?auto=format&fit=crop&q=80&w=2000`}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display !text-xl !font-semibold text-white">{category.name}</h3>
                <span className="mt-1 inline-block text-xs uppercase tracking-widest text-white/70 transition-colors group-hover:text-accent">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function categoryImage(slug: string): string {
  const map: Record<string, string> = {
    women: "photo-1483985988355-763728e1935b",
    men: "photo-1490578474895-699cd4e2cf59",
    streetwear: "photo-1516257984-b1b4d707412e",
    footwear: "photo-1549298916-b41d501d3772",
    accessories: "photo-1590874103328-eac38a683ce7",
  };
  return map[slug] ?? "photo-1483985988355-763728e1935b";
}