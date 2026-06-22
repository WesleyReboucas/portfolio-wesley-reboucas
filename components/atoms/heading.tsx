import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type HeadingLevel = 1 | 2 | 3 | 4;
type HeadingSize = "hero" | "section" | "card" | "small";

type HeadingProps = {
  children: ReactNode;
  className?: string;
  level?: HeadingLevel;
  size?: HeadingSize;
} & Omit<HTMLAttributes<HTMLHeadingElement>, "children">;

const sizeClasses: Record<HeadingSize, string> = {
  hero:
    "text-hero-mobile leading-hero tracking-hero md:text-hero font-semibold",
  section:
    "text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-5xl",
  card: "text-xl font-semibold leading-tight tracking-[-0.02em] md:text-2xl",
  small: "text-base font-semibold leading-snug tracking-[-0.01em]",
};

export function Heading({
  children,
  className,
  level = 2,
  size = "section",
  ...props
}: HeadingProps) {
  const Component = `h${level}` as const;

  return (
    <Component className={cn(sizeClasses[size], className)} {...props}>
      {children}
    </Component>
  );
}

