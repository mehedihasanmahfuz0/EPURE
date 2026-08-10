"use client";

import { Container } from "@/components/ui/container";
import { SectionHeader } from "./section-header";
import { testimonials } from "@/services/mock/data/products";
import { Rating } from "@/components/ui/rating";
import { Quote } from "@/components/icons/icons";
import { Carousel } from "@/components/ui/carousel";

export function TestimonialsSection() {
  return (
    <section className="bg-surface">
      <Container className="py-12 sm:py-16 xl:py-20">
        <SectionHeader
          eyebrow="From our community"
          title="Who Should Use Épure"
          description="A word from people who made the switch — and haven't looked back."
          align="center"
        />
        <Carousel ariaLabel="Customer testimonials" slideClassName="w-full sm:w-[48%] lg:w-[31%]">
          {testimonials.slice(0, 6).map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card"
            >
              <Quote className="h-6 w-6 text-accent" />
              <blockquote className="text-sm leading-7 text-ink">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink">{testimonial.author}</p>
                  <p className="text-xs text-ink-muted">{testimonial.role}</p>
                </div>
                <Rating value={testimonial.rating} />
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}