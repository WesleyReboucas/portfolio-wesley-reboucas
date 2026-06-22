import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type BadgeVariant = "neutral" | "accent" | "outline" | "status";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
} & HTMLAttributes<HTMLSpanElement>;

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-black/6 text-text-gray dark:bg-white/10 dark:text-light-gray",
  accent: "bg-accent-blue/10 text-accent-blue",
  outline:
    "border border-border-gray text-text-gray dark:border-white/15 dark:text-light-gray",
  status:
    "before:size-1.5 before:rounded-full before:bg-accent-green text-text-gray dark:text-light-gray",
};

export function Badge({
  children,
  className,
  variant = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center gap-2 rounded-pill px-3 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

