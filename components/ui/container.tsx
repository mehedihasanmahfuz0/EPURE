import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type ContainerVariant = "small" | "medium" | "large" | "full" | "readable";

const widths: Record<ContainerVariant, string> = {
  small: "max-w-3xl",
  medium: "max-w-5xl",
  large: "max-w-7xl",
  full: "max-w-none",
  readable: "max-w-2xl",
};

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ContainerVariant;
  as?: "div" | "section" | "header" | "footer";
  children?: ReactNode;
}

export function Container({
  variant = "large",
  as: Tag = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Tag className={cn("mx-auto w-full px-3 sm:px-6 lg:px-8", widths[variant], className)} {...props}>
      {children}
    </Tag>
  );
}