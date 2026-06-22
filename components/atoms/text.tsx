import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils/cn";

type TextVariant = "body" | "lead" | "caption" | "label";

type TextProps<T extends ElementType = "p"> = {
  as?: T;
  children: ReactNode;
  className?: string;
  variant?: TextVariant;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

const variantClasses: Record<TextVariant, string> = {
  body: "text-base leading-relaxed md:text-lg",
  lead: "text-xl leading-snug tracking-tight md:text-2xl",
  caption: "text-sm leading-relaxed",
  label: "label",
};

export function Text<T extends ElementType = "p">({
  as,
  children,
  className,
  variant = "body",
  ...props
}: TextProps<T>) {
  const Component = as ?? "p";

  return (
    <Component className={cn(variantClasses[variant], className)} {...props}>
      {children}
    </Component>
  );
}

