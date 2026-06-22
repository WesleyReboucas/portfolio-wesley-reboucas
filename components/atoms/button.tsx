import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { Icon, type IconName } from "@/components/atoms/icon";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "icon";

type SharedProps = {
  children: ReactNode;
  className?: string;
  icon?: IconName;
  variant?: ButtonVariant;
};

type ButtonAsLink = SharedProps & {
  href: string;
  type?: never;
};

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-black text-white hover:bg-graphite dark:bg-white dark:text-black dark:hover:bg-light-gray",
  secondary:
    "border border-border-gray bg-transparent text-black hover:border-medium-gray dark:border-white/20 dark:text-white dark:hover:border-white/40",
  ghost:
    "bg-transparent text-text-gray hover:bg-black/5 hover:text-black dark:text-light-gray dark:hover:bg-white/10 dark:hover:text-white",
  icon:
    "size-12 bg-transparent p-0 text-text-gray hover:bg-black/5 hover:text-black dark:text-light-gray dark:hover:bg-white/10 dark:hover:text-white",
};

const baseClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-button px-5 text-sm font-medium transition-[background-color,border-color,color,opacity,transform] duration-default ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-blue disabled:pointer-events-none disabled:opacity-50";

export function Button({
  children,
  className,
  icon,
  variant = "primary",
  ...props
}: ButtonProps) {
  const styles = cn(baseClass, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {icon ? <Icon name={icon} size={16} /> : null}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link className={styles} href={props.href}>
        {content}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {content}
    </button>
  );
}

