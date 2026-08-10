"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/icons/icons";

export function FeaturedCollectionBanner() {
  return (
    <section className="bg-surface">
      <Container className="py-12 sm:py-16 xl:py-20">
        <div className="grid overflow-hidden rounded-xl border border-border bg-background lg:grid-cols-2">
          <div className="relative min-h-72 lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1200"
              alt="New season collection on display"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 p-8 sm:p-12 lg:p-16">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
              Featured collection
            </p>
            <h2 className="mb-0 text-balance">How the New Season Works With Your Wardrobe</h2>
            <p className="max-w-md text-base leading-7 text-ink-muted">
              Twelve pieces, two palettes, one continuous story — designed to layer with what you
              already own and outlast every trend.
            </p>
            <div className="mt-2">
              <Button href="/category/new-in" size="lg">
                Shop the Collection <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}