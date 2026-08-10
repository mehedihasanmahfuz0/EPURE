import type { HTMLAttributes, ReactNode } from "react";
import type { BadgeKind } from "@/types";
import { cn } from "@/utils/cn";

type BadgeVariant = BadgeKind | "neutral" | "success" | "warning" | "error" | "info";

const styles: Record<BadgeVariant, string> = {
  new: "bg-accent-soft text-accent border border-accent/20",
  sale: "bg-error/10 text-error border border-error/20",
  sold_out: "bg-muted text-ink-muted border border-border",
  best_seller: "bg-primary/95 text-primary-fg border border-primary/10",
  limited: "bg-accent-soft text-accent border border-accent/20",
  neutral: "bg-muted text-ink-muted border border-border",
  success: "bg-success/10 text-success border border-success/20",
  warning: "bg-warning/10 text-warning border border-warning/20",
  error: "bg-error/10 text-error border border-error/20",
  info: "bg-info/10 text-info border border-info/20",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children?: ReactNode;
}

export function Badge({ variant = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-xs font-medium",
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}