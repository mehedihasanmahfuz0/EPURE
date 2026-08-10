"use client";

import type { Money } from "@/types";
import { cn } from "@/utils/cn";
import { discountPercent } from "@/utils/format";
import { useFormatMoney } from "@/hooks/use-format";

export interface PriceProps {
  price: Money;
  compareAtPrice?: Money;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
};

export function Price({ price, compareAtPrice, className, size = "md" }: PriceProps) {
  const format = useFormatMoney();
  const discount = discountPercent(price.amount, compareAtPrice?.amount);

  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-2", sizeClasses[size], className)}>
      <span className="font-medium text-ink">{format(price.amount)}</span>
      {compareAtPrice && (
        <span className="text-sm text-ink-subtle line-through decoration-ink-subtle/60">
          {format(compareAtPrice.amount)}
        </span>
      )}
      {discount && (
        <span className="rounded-sm bg-error/10 px-1.5 py-0.5 text-xs font-semibold text-error">
          -{discount}%
        </span>
      )}
    </span>
  );
}