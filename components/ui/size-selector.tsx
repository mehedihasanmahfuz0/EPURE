"use client";

import { cn } from "@/utils/cn";

export interface SizeSelectorProps {
  sizes: string[];
  selected?: string;
  onSelect?: (size: string) => void;
  disabled?: (size: string) => boolean;
  className?: string;
}

export function SizeSelector({
  sizes,
  selected,
  onSelect,
  disabled,
  className,
}: SizeSelectorProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)} role="group" aria-label="Size">
      {sizes.map((size) => {
        const isDisabled = disabled?.(size) ?? false;
        const isSelected = selected === size;
        return (
          <button
            key={size}
            type="button"
            onClick={() => onSelect?.(size)}
            disabled={isDisabled}
            aria-pressed={isSelected}
            aria-label={`Size ${size}`}
            className={cn(
              "inline-flex h-11 min-w-12 items-center justify-center rounded-md border px-3 text-sm font-medium transition-all duration-300",
              isSelected
                ? "border-primary bg-primary text-primary-fg shadow-sm"
                : isDisabled
                  ? "cursor-not-allowed border-border text-ink-subtle/60 line-through"
                  : "border-border bg-surface text-ink hover:border-accent hover:text-accent hover:-translate-y-0.5"
            )}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}