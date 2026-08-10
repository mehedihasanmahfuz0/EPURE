"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import { Minus, Plus } from "@/components/icons/icons";

export interface QuantitySelectorProps {
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
  label?: string;
}

export function QuantitySelector({
  value = 1,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  className,
  label,
}: QuantitySelectorProps) {
  const [internal, setInternal] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  if (value !== prevValue) {
    setPrevValue(value);
    setInternal(value);
  }

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <div
      className={cn("inline-flex items-center rounded-md border border-border bg-surface", className)}
    >
      <button
        type="button"
        onClick={() => commit(internal - 1)}
        aria-label={label ? `Decrease ${label}` : "Decrease quantity"}
        className={cn(
          "flex items-center justify-center text-ink transition-colors hover:text-accent",
          size === "sm" ? "h-8 w-9" : "h-11 w-12"
        )}
        disabled={internal <= min}
      >
        <Minus size={size === "sm" ? 14 : 16} />
      </button>
      <span
        className={cn(
          "text-center font-medium tabular-nums text-ink",
          size === "sm" ? "w-8 text-sm" : "w-10"
        )}
        aria-live="polite"
      >
        {internal}
      </span>
      <button
        type="button"
        onClick={() => commit(internal + 1)}
        aria-label={label ? `Increase ${label}` : "Increase quantity"}
        className={cn(
          "flex items-center justify-center text-ink transition-colors hover:text-accent",
          size === "sm" ? "h-8 w-9" : "h-11 w-12"
        )}
        disabled={internal >= max}
      >
        <Plus size={size === "sm" ? 14 : 16} />
      </button>
    </div>
  );
}