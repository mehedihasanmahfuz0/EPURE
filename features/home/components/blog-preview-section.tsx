"use client";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "./section-header";
import { journalPosts } from "@/services/mock/data/products";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/utils/format";
import { Tag } from "@/components/icons/icons";

export function BlogPreviewSection() {
  return (
    <section className="bg-surface" id="journal">
      <Container className="py-12 sm:py-16 xl:py-20">
        <SectionHeader
          eyebrow="The Journal"
          title="How Style Evolves From the Inside Out"
          description="Guides, sourcing stories and styling essays from the Épure atelier."
          href="/"
          linkLabel="Read the journal"
        />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {journalPosts.map((post) => (
            <article
              key={post.id}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg bg-muted">
                <Image
                  src={post.cover.src}
                  alt={post.cover.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-xs font-medium text-ink shadow-sm backdrop-blur-sm">
                  <Tag className="h-3 w-3" />
                  {post.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <time className="text-xs uppercase tracking-widest text-ink-subtle">
                  {formatDate(post.publishedAt)}
                </time>
                <h3 className="font-display mb-0 !text-xl !font-semibold text-ink transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="flex-1 text-sm leading-6 text-ink-muted">{post.excerpt}</p>
                <Button variant="ghost" size="sm" className="self-start px-0 text-accent">
                  Read more →
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}