"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/utils/cn";
import { ChevronLeft, ChevronRight } from "@/components/icons/icons";

interface CarouselProps {
  children: ReactNode;
  className?: string;
  slideClassName?: string;
  showControls?: boolean;
  ariaLabel?: string;
}

export function Carousel({
  children,
  className,
  slideClassName,
  showControls = true,
  ariaLabel = "Carousel",
}: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const timer = window.setTimeout(update, 0);
    emblaApi.on("select", update);
    emblaApi.on("reInit", update);
    emblaApi.on("resize", update);
    return () => {
      window.clearTimeout(timer);
      emblaApi.off("select", update);
      emblaApi.off("reInit", update);
      emblaApi.off("resize", update);
    };
  }, [emblaApi, update]);

  return (
    <div
      className={cn("relative", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-4 sm:gap-6">
          {Array.isArray(children)
            ? children.map((child, index) => (
                <div
                  key={index}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${index + 1}`}
                  className={cn("min-w-0 flex-none", slideClassName)}
                >
                  {child}
                </div>
              ))
            : children}
        </div>
      </div>
      {showControls && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}