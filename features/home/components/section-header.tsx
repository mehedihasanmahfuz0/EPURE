import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";
import { ArrowRight } from "@/components/icons/icons";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 sm:gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      )}
      <h2 className="mb-0 max-w-2xl text-pretty">{title}</h2>
      {description && <p className="max-w-xl text-base text-ink-muted">{description}</p>}
      {href && (
        <Link
          href={href}
          className="group mt-2 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
        >
          {linkLabel}
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}

export function Section({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn("py-12 sm:py-16 xl:py-20", className)} aria-label={undefined}>
      {children}
    </section>
  );
}