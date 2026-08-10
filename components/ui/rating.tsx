import { cn } from "@/utils/cn";
import { Star, StarOutline } from "@/components/icons/icons";

export interface RatingProps {
  value: number;
  count?: number;
  size?: "sm" | "md";
  showValue?: boolean;
  className?: string;
}

const sizes = { sm: "h-3.5 w-3.5", md: "h-4 w-4" };

export function Rating({ value, count, size = "sm", showValue = false, className }: RatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <span className="flex items-center gap-0.5 text-accent" role="img" aria-label={`Rated ${value} out of 5`}>
        {stars.map((star) => {
          const filled = value >= star - 0.5;
          const Icon = filled ? Star : StarOutline;
          return (
            <Icon
              key={star}
              className={cn(sizes[size], filled ? "text-accent" : "text-border-strong")}
            />
          );
        })}
      </span>
      {showValue && <span className="ml-1 text-sm font-medium text-ink">{value.toFixed(1)}</span>}
      {typeof count === "number" && (
        <span className="ml-0.5 text-xs text-ink-muted">({count})</span>
      )}
    </span>
  );
}