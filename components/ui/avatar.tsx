import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { initials } from "@/utils/format";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  name?: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  alt?: string;
}

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-lg",
};

export function Avatar({ name = "", src, size = "md", alt, className, ...props }: AvatarProps) {
  const [first = "", last = ""] = name.split(" ");
  const label = alt ?? name;

  return (
    <span
      role="img"
      aria-label={label || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent-soft text-accent",
        sizes[size],
        className
      )}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <span aria-hidden="true">{initials(first, last)}</span>
      )}
    </span>
  );
}