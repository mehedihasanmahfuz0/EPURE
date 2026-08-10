"use client";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "./section-header";
import { siteConfig } from "@/config/site";
import { Instagram } from "@/components/icons/icons";

const posts = [
  "photo-1529626455594-4ff0802cfb7e",
  "photo-1509319117193-57bab727e09d",
  "photo-1490481651871-ab68de25d43d",
  "photo-1567401893414-76b7b1e5a7a5",
];

export function InstagramSection() {
  return (
    <section className="bg-background">
      <Container className="py-12 sm:py-16 xl:py-20">
        <SectionHeader
          eyebrow="Follow along"
          title="Advantages of Styling With @ephure"
          description="Daily outfit inspiration, behind-the-scenes sourcing and early lookbooks."
          align="center"
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {posts.map((photo, index) => (
            <a
              key={photo}
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-lg bg-muted"
              aria-label={`Instagram post ${index + 1}`}
            >
              <Image
                src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&q=80&w=600`}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/30 group-hover:opacity-100">
                <Instagram className="h-6 w-6 text-white" />
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}