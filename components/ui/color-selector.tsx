"use client";

import { cn } from "@/utils/cn";
import { Check } from "@/components/icons/icons";

export interface ColorSelectorProps {
  colors: string[];
  selected?: string;
  onSelect?: (color: string) => void;
  className?: string;
}

export function ColorSelector({ colors, selected, onSelect, className }: ColorSelectorProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)} role="group" aria-label="Color">
      {colors.map((color) => {
        const isSelected = selected === color;
        return (
          <button
            key={color}
            type="button"
            onClick={() => onSelect?.(color)}
            aria-label={`Color ${color}`}
            aria-pressed={isSelected}
            className={cn(
              "relative h-8 w-8 rounded-full border transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-accent",
              isSelected ? "border-primary" : "border-border-strong"
            )}
            style={{ backgroundColor: color }}
          >
            {isSelected && (
              <span className="absolute inset-0 flex items-center justify-center text-white drop-shadow">
                <Check size={14} strokeWidth={2.5} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}